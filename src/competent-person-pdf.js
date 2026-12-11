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
 const bold=await pdf.embedFont(StandardFonts.HelveticaBold);
 function field(value,x,y,width,{size=11,lines=1}={}){
  const content=String(value??'').replace(/\s+/g,' ').trim();
  if(!content)return;
  try{
   for(let point=size;point>=7;point-=0.5){
    const widthOf=line=>font.widthOfTextAtSize(line,point);
    const rows=[];
    let current='';
    for(const word of content.split(' ')){
     const next=current?current+' '+word:word;
     if(widthOf(next)<=width){current=next;continue}
     if(current)rows.push(current);
     current='';
     for(const char of word){
      if(current&&widthOf(current+char)>width){rows.push(current);current=''}
      current+=char;
     }
    }
    if(current)rows.push(current);
    if(rows.length>lines||(rows.length>1&&point>8.5))continue;
    const leading=point+1;
    rows.forEach((line,index)=>page.drawText(line,{x,y:y+(rows.length-1-index)*leading,size:point,font,color:ink}));
    return;
   }
  }catch{throw Error('A designation field contains characters unsupported by the supplied PDF font.');}
  throw Error('A designation field is too long for the supplied PDF. Shorten the field and try again.');
 }
 field(d.employee_name,40,551,318,{lines:2});
 field(d.job_title,380,551,188,{lines:2});
 field(`${d.project_name} / ${d.authorized_area}`,40,513,240,{size:10,lines:2});
 field(dateOnly(d.effective_date),303,513,123);
 field(record.report_number,449,513,119,{size:10});
 for(const [index,key] of ['training','experience','field_evaluation'].entries()){
  if(!d.verification?.[key])continue;
  const x=[41,212,396][index],y=423;
  page.drawLine({start:{x,y:y+1.9},end:{x:x+1.9,y},color:ink,thickness:1.15});
  page.drawLine({start:{x:x+1.9,y},end:{x:x+6.6,y:y+5.6},color:ink,thickness:1.15});
 }
 field(d.limitations,40,390,529,{size:10,lines:2});

 // Replace the original signature blanks with two aligned panels in the same space.
 page.drawRectangle({x:39,y:66,width:534,height:75,color:rgb(1,1,1)});
 for(const [role,x,label] of [
  ['director',40,'AUTHORIZED EMPLOYER REPRESENTATIVE / SAFETY DIRECTOR'],
  ['employee',322,'DESIGNATED COMPETENT PERSON'],
 ]){
  const signature=record.approvals[role];
  page.drawText(label,{x,y:131,size:7.5,font:bold,color:ink});
  field(signature?.name,x,118,245,{size:10});
  for(const stroke of signatureStrokes(signature?.strokes)){
   const points=stroke.map(([a,b])=>[a*205,b*24]);
   if(points.length===1){
    page.drawCircle({x:x+points[0][0],y:112-points[0][1],size:.65,color:ink});
   }else{
    const path=points.map(([a,b],index)=>`${index?'L':'M'} ${a.toFixed(2)} ${b.toFixed(2)}`).join(' ');
    page.drawSvgPath(path,{x,y:112,borderColor:ink,borderWidth:1});
   }
  }
  page.drawLine({start:{x,y:84},end:{x:x+250,y:84},thickness:.5,color:rgb(.70,.75,.78)});
  page.drawText('Signature / Date',{x,y:72,size:8,font,color:ink});
  field(signDate(d.signed_at),x+75,72,100,{size:9});
 }
 pdf.setTitle('G&E | Competent Person Designation');
 pdf.setAuthor('G&E Safety Department');
 return pdf.save({useObjectStreams:false});
}
