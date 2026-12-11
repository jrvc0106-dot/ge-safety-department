import {PDFDocument,StandardFonts,rgb} from 'pdf-lib';
import {signatureStrokes} from './jha-signatures.js';

const ink=rgb(.13,.20,.24);
const dateOnly=value=>value?.split('-').slice(1).concat(value?.split('-')[0]).join('/')||'';
const signDate=value=>value?new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'2-digit',day:'2-digit',year:'numeric'}).format(new Date(value)):'';

export async function fillCompetentPersonPdf(template,record){
 const d=record.approvals?.competent_person;
 if(!d)throw Error('Designation details are unavailable.');
 const original=await PDFDocument.load(template);
 const [sourcePage]=original.getPages();
 if(original.getPageCount()!==1||sourcePage.getWidth()!==612||sourcePage.getHeight()!==792)throw Error('The designation template must be one US Letter page.');
 const pdf=await PDFDocument.create();
 const [page]=await pdf.copyPages(original,[0]);
 pdf.addPage(page);
 const font=await pdf.embedFont(StandardFonts.Helvetica);
 function text(value,x,y,width,size=10,minSize=6.5){
  const content=String(value??'').replace(/\s+/g,' ').trim();
  if(!content)return;
  let measured;
  try{measured=font.widthOfTextAtSize(content,size)}catch{throw Error('A designation field contains characters unsupported by the supplied PDF font.');}
  const fitted=Math.min(size,size*width/measured);
  if(fitted<minSize)throw Error('A designation field is too long for the supplied PDF. Shorten the field and try again.');
  page.drawText(content,{x,y,size:fitted,font,color:ink});
 }
 text(d.employee_name,40,551,318);
 text(d.job_title,380,551,188);
 text(`${d.project_name} / ${d.authorized_area}`,40,513,240,9);
 text(dateOnly(d.effective_date),303,513,123);
 text(record.report_number,449,513,119,9);
 for(const [index,key] of ['training','experience','field_evaluation'].entries()){
  if(!d.verification?.[key])continue;
  const x=[41,212,396][index],y=423;
  page.drawLine({start:{x,y:y+1.9},end:{x:x+1.9,y},color:ink,thickness:1.15});
  page.drawLine({start:{x:x+1.9,y},end:{x:x+6.6,y:y+5.6},color:ink,thickness:1.15});
 }
 text(d.limitations,40,391,529,9);
 for(const [role,x] of [['director',40],['employee',322]]){
  const recordSignature=record.approvals[role];
  text(recordSignature?.name,x,117,243,8);
  for(const stroke of signatureStrokes(recordSignature?.strokes)){
   const points=stroke.map(([a,b])=>[a*142,b*13]);
   if(points.length===1){
    page.drawCircle({x:x+points[0][0],y:112-points[0][1],size:.55,color:ink});
   }else{
    const path=points.map(([a,b],index)=>`${index?'L':'M'} ${a.toFixed(2)} ${b.toFixed(2)}`).join(' ');
    page.drawSvgPath(path,{x,y:112,borderColor:ink,borderWidth:.85});
   }
  }
  text(signDate(d.signed_at),x+76,86,100,8);
 }
 pdf.setTitle('G&E | Competent Person Designation');
 pdf.setAuthor('G&E Safety Department');
 return pdf.save({useObjectStreams:false});
}
