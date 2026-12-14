// Evidence storage accepts images only. Render each PDF page locally in order.
import {getDocument,GlobalWorkerOptions} from 'pdfjs-dist/legacy/build/pdf.mjs';
import worker from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';
GlobalWorkerOptions.workerSrc=worker;
export async function engineerPages(file){
 const task=getDocument({data:await file.arrayBuffer(),isEvalSupported:false,useSystemFonts:true});
 const pages=[];
 try{
  const doc=await task.promise;
  for(let i=1;i<=doc.numPages;i++){
   const page=await doc.getPage(i);
   const size=page.getViewport({scale:1});
   const viewport=page.getViewport({scale:2200/Math.max(size.width,size.height)});
   const canvas=document.createElement('canvas');
   canvas.width=Math.ceil(viewport.width);
   canvas.height=Math.ceil(viewport.height);
   try{
    await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.96));
    if(!blob)throw Error('Could not render the engineering document.');
    pages.push(new File([blob],'engineer-'+i+'.jpg',{type:blob.type}));
   }finally{canvas.width=canvas.height=0;page.cleanup()}
  }
  return pages;
 }finally{await task.destroy()}
}
