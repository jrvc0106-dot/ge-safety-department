import {createTaskQueue} from './image-cache.js';

export function photoDimensions(width,height,maxEdge=3072,maxPixels=6000000){
 const scale=Math.min(1,maxEdge/Math.max(width,height),Math.sqrt(maxPixels/(width*height)));
 return {width:Math.max(1,Math.floor(width*scale)),height:Math.max(1,Math.floor(height*scale))};
}
async function decodePhoto(file){
 if(typeof createImageBitmap==='function'){
  try{return await createImageBitmap(file)}catch{}
 }
 const url=URL.createObjectURL(file),image=new Image();
 try{
  await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=url});
  return {width:image.naturalWidth,height:image.naturalHeight,image,close(){image.src=''}};
 }catch(error){
  if(!/\.tiff?$/i.test(file.name||'')&&!/^image\/tiff?$/i.test(file.type||''))throw error;
  const {default:tiff}=await import('utif');
  const bytes=await file.arrayBuffer();
  const [page]=tiff.decode(bytes);
  const width=page?.t256?.[0],height=page?.t257?.[0];
  if(!(width>0&&height>0&&width*height<=32000000))throw Error('TIFF dimensions are unsupported');
  tiff.decodeImage(bytes,page);
  const rgba=tiff.toRGBA8(page);
  const surface=document.createElement('canvas');surface.width=width;surface.height=height;
  surface.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(rgba.buffer,rgba.byteOffset,rgba.byteLength),width,height),0,0);
  return {width,height,image:surface,close(){surface.width=0;surface.height=0}};
 }finally{URL.revokeObjectURL(url)}
}
export function createPhotoOptimizer({decode=decodePhoto,canvas=()=>document.createElement('canvas'),makeFile=(blob,file)=>new File([blob],file.name,{type:blob.type,lastModified:file.lastModified}),queue=createTaskQueue(1),maxEdge=3072,maxPixels=6000000,minBytes=1024*1024,quality=.94,includePng=false,targetBytes=Infinity,pngTargetBytes=10*1024*1024}={}){
 const prepared=new WeakMap();
 return function optimize(file){
  if(!file||file.size<minBytes||!['image/jpeg','image/webp',...(includePng?['image/png']:[])].includes(file.type))return Promise.resolve(file);
  if(prepared.has(file))return prepared.get(file);
  const pending=queue(async()=>{
   let bitmap,surface;
   try{
    bitmap=await decode(file);if(!bitmap.width||!bitmap.height)return file;
    const dimensions=photoDimensions(bitmap.width,bitmap.height,maxEdge,maxPixels);
    surface=canvas();surface.width=dimensions.width;surface.height=dimensions.height;
    const context=surface.getContext('2d');if(!context)return file;
    context.imageSmoothingEnabled=true;context.imageSmoothingQuality='high';
    context.drawImage(bitmap.image||bitmap,0,0,dimensions.width,dimensions.height);
    // The original decoded photo is no longer needed while encoding the canvas.
    bitmap.close?.();bitmap=null;
    let blob=await new Promise(resolve=>surface.toBlob(resolve,file.type,quality));
    if(blob?.size>pngTargetBytes&&file.type==='image/png'&&includePng){
     const webp=await new Promise(resolve=>surface.toBlob(resolve,'image/webp',quality));
     if(webp?.size&&webp.type==='image/webp'&&webp.size<Math.min(blob.size,file.size*.85)){
      const result=new File([webp],(file.name||'photo').replace(/\.[^.]+$/,'')+'.webp',{type:webp.type,lastModified:file.lastModified});
      prepared.set(result,Promise.resolve(result));return result;
     }
    }
    if(blob?.size>targetBytes&&file.type!=='image/png'){
     const lighter=await new Promise(resolve=>surface.toBlob(resolve,file.type,Math.max(.68,quality-.10)));
     if(lighter?.size&&lighter.type===file.type&&lighter.size<blob.size)blob=lighter;
    }
    if(!blob?.size||blob.type!==file.type||blob.size>=file.size*.85)return file;
    const result=makeFile(blob,file);prepared.set(result,Promise.resolve(result));return result;
   }catch{return file}finally{
    bitmap?.close?.();if(surface){surface.width=0;surface.height=0}
   }
  });
  prepared.set(file,pending);return pending;
 };
}
export const optimizePhoto=createPhotoOptimizer();

 
// Normalize browser-decodable evidence formats to a stable still image for PDF.
// Preserve existing JPEG/PNG/WebP behavior and never silently omit evidence.
export function createEvidencePhotoNormalizer({decode=decodePhoto,canvas=()=>document.createElement('canvas'),makeFile=(blob,file)=>new File([blob],(file.name||'photo').replace(/\.[^.]+$/,'')+'.png',{type:'image/png',lastModified:file.lastModified}),optimize=optimizePhoto,queue=createTaskQueue(1),maxEdge=3072,maxPixels=6000000,preferWebp=false,quality=.88}={}){
 const pending=new WeakMap();
 return function normalize(file){
  if(!file?.size)return Promise.reject(new Error('Evidence photo is empty.'));
  if(/^image\/(jpeg|png|webp)$/i.test(file.type))return optimize(file);
  if(pending.has(file))return pending.get(file);
  const task=queue(async()=>{
   let bitmap,surface;
   try{
    bitmap=await decode(file);
    if(!Number.isFinite(bitmap.width)||!Number.isFinite(bitmap.height)||bitmap.width<=0||bitmap.height<=0)throw new Error('Invalid image dimensions');
    const size=photoDimensions(bitmap.width,bitmap.height,maxEdge,maxPixels);
    surface=canvas();surface.width=size.width;surface.height=size.height;
    const context=surface.getContext('2d');
    if(!context)throw new Error('Image canvas unavailable');
    context.imageSmoothingEnabled=true;context.imageSmoothingQuality='high';
    context.drawImage(bitmap.image||bitmap,0,0,size.width,size.height);
    if(preferWebp){
     const webp=await new Promise(resolve=>surface.toBlob(resolve,'image/webp',quality));
     if(webp?.size&&webp.type==='image/webp')return new File([webp],(file.name||'photo').replace(/\.[^.]+$/,'')+'.webp',{type:webp.type,lastModified:file.lastModified});
    }
    const blob=await new Promise(resolve=>surface.toBlob(resolve,'image/png'));
    if(!blob?.size||blob.type!=='image/png')throw new Error('Image conversion failed');
    if(blob.size>10*1024*1024){
     const webp=await new Promise(resolve=>surface.toBlob(resolve,'image/webp',.88));
     if(webp?.size&&webp.type==='image/webp'&&webp.size<blob.size)
      return new File([webp],(file.name||'photo').replace(/\.[^.]+$/,'')+'.webp',{type:webp.type,lastModified:file.lastModified});
    }
    return makeFile(blob,file);
   }catch(error){throw new Error('This evidence image could not be decoded. Convert it to JPEG or PNG and retry.',{cause:error})}
   finally{bitmap?.close?.();if(surface){surface.width=0;surface.height=0}}
  });
  pending.set(file,task);task.catch(()=>pending.delete(file));return task;
 };
}
const evidenceQueue=createTaskQueue(1);
const reportProfile={maxEdge:2400,maxPixels:4200000,minBytes:450000,quality:.87,includePng:true,targetBytes:700000,pngTargetBytes:2000000};
const jhaProfile={maxEdge:1920,maxPixels:3000000,minBytes:300000,quality:.83,includePng:true,targetBytes:450000,pngTargetBytes:950000};
function evidenceProfile(profile){
 return createEvidencePhotoNormalizer({...profile,preferWebp:true,optimize:createPhotoOptimizer({...profile,queue:evidenceQueue}),queue:evidenceQueue});
}
export const normalizeEvidencePhoto=evidenceProfile(reportProfile);
export const normalizeJhaEvidencePhoto=evidenceProfile(jhaProfile);
