import {createTaskQueue} from './image-cache.js';

export function photoDimensions(width,height){
 const scale=Math.min(1,3072/Math.max(width,height),Math.sqrt(6000000/(width*height)));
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
 }finally{URL.revokeObjectURL(url)}
}
export function createPhotoOptimizer({decode=decodePhoto,canvas=()=>document.createElement('canvas'),makeFile=(blob,file)=>new File([blob],file.name,{type:file.type,lastModified:file.lastModified}),queue=createTaskQueue(1)}={}){
 const prepared=new WeakMap();
 return function optimize(file){
  // Keep documents, screenshots, transparency and small images unchanged.
  if(!file||file.size<1024*1024||!['image/jpeg','image/webp'].includes(file.type))return Promise.resolve(file);
  if(prepared.has(file))return prepared.get(file);
  const pending=queue(async()=>{
   let bitmap,surface;
   try{
    bitmap=await decode(file);if(!bitmap.width||!bitmap.height)return file;
    const dimensions=photoDimensions(bitmap.width,bitmap.height);
    surface=canvas();surface.width=dimensions.width;surface.height=dimensions.height;
    const context=surface.getContext('2d');if(!context)return file;
    context.imageSmoothingEnabled=true;context.imageSmoothingQuality='high';
    context.drawImage(bitmap.image||bitmap,0,0,dimensions.width,dimensions.height);
    // The original decoded photo is no longer needed while encoding the canvas.
    bitmap.close?.();bitmap=null;
    const blob=await new Promise(resolve=>surface.toBlob(resolve,file.type,.94));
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
export function createEvidencePhotoNormalizer({decode=decodePhoto,canvas=()=>document.createElement('canvas'),makeFile=(blob,file)=>new File([blob],(file.name||'photo').replace(/\.[^.]+$/,'')+'.png',{type:'image/png',lastModified:file.lastModified}),optimize=optimizePhoto,queue=createTaskQueue(1)}={}){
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
    const size=photoDimensions(bitmap.width,bitmap.height);
    surface=canvas();surface.width=size.width;surface.height=size.height;
    const context=surface.getContext('2d');
    if(!context)throw new Error('Image canvas unavailable');
    context.imageSmoothingEnabled=true;context.imageSmoothingQuality='high';
    context.drawImage(bitmap.image||bitmap,0,0,size.width,size.height);
    const blob=await new Promise(resolve=>surface.toBlob(resolve,'image/png'));
    if(!blob?.size||blob.type!=='image/png')throw new Error('Image conversion failed');
    return makeFile(blob,file);
   }catch(error){throw new Error('This evidence image could not be decoded. Convert it to JPEG or PNG and retry.',{cause:error})}
   finally{bitmap?.close?.();if(surface){surface.width=0;surface.height=0}}
  });
  pending.set(file,task);task.catch(()=>pending.delete(file));return task;
 };
}
export const normalizeEvidencePhoto=createEvidencePhotoNormalizer();
