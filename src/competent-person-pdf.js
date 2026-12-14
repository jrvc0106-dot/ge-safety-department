import {PDFDocument,StandardFonts,rgb,PDFName,pushGraphicsState,concatTransformationMatrix,drawObject,popGraphicsState} from 'pdf-lib';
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
 if(d.activities?.length){
  // Retain the template's high-resolution logo and discard its excavation-specific content.
  const logo=page.node.Resources().lookup(PDFName.of('XObject')).keys()[0];
  page.node.delete(PDFName.of('Contents'));
  page.pushOperators(pushGraphicsState(),concatTransformationMatrix(80,0,0,54.4,35,715),drawObject(logo),popGraphicsState());
  const white=rgb(1,1,1),muted=rgb(.29,.36,.40),tint=rgb(.94,.95,.96),red=rgb(.69,.13,.14);
  const box=(x,y,width,height,color)=>page.drawRectangle({x,y,width,height,color});
  const label=(value,x,y,size=8,color=muted)=>page.drawText(value,{x,y,size,font:bold,color});
  function band(title,y){
   box(35,y,542,22,ink);
   box(35,y,4,22,red);
   label(title,47,y+7,9,white);
  }
  label('G&E FLORIDA CONTRACTORS    /    SAFETY DEPARTMENT',132,750,9);
  label('GE ONE',532,750,10,red);
  label('Competent Person Designation',131,721,23,ink);
  band('01    EMPLOYEE & AUTHORIZED WORK AREA',681);
  label('EMPLOYEE NAME',40,667);
  label('JOB TITLE',356,667);
  field(d.employee_name,40,643,305,{size:13,lines:2});
  field(d.job_title,356,643,216,{lines:2});
  label('PROJECT / WORK AREA',40,626);
  label('EFFECTIVE DATE',359,626);
  label('CONTROL NUMBER',445,626);
  field(d.project_name+' / '+d.authorized_area,40,600,310,{lines:3});
  field(dateOnly(d.effective_date),359,600,80,{size:10});
  field(record.report_number,445,600,130,{size:10});
  band('02    ASSIGNED DUTIES     /     29 CFR PART 1926',565);
  const step=Math.min(65,252/d.activities.length);
  let y=565;
  for(const [i,a] of d.activities.entries()){
   y-=step;
   if(i%2===0)box(35,y,542,step,tint);
   const base=y+step/2;
   field(a.title,44,base+2,365,{size:11,lines:2});
   label((a.inspectionOnly?'INSPECTION ONLY   /   ':'')+'1926.'+a.section,414,base+3,8);
   field(a.duty,44,base-12,522,{size:9.5});
  }
  const extra=y-313;
  band('03    EMPLOYER VERIFICATION & LIMITATIONS',y-28);
  field('Evidence reviewed: '+[['training','Training records'],['experience','Relevant experience'],['field_evaluation','Field evaluation']]
    .filter(([k])=>d.verification[k]).map(([,v])=>v).join('   /   '),40,y-46,530,{size:10});
  label('ADDITIONAL SCOPE / LIMITATIONS',40,y-63);
  field(d.limitations||'Limited to the activities and work area listed above.',40,y-94,532,{size:10,lines:3});
  const top=208+extra;
  box(35,132,542,top-132,tint);
  label('STOP WORK AUTHORITY    /    29 CFR 1926.32(f) AND 1926.20(b)(2)',45,top-16,9,red);
  field('G&E authorizes this employee to identify existing and predictable hazards, stop unsafe work and take',45,top-31,521,{size:10});
  field('prompt corrective measures within the verified scope. Separate credentials and training still apply.',45,top-44,521,{size:10});
  if(extra>=38){
   label('FIELD RESPONSIBILITIES',45,top-64,9);
   field('Inspect the assigned work area, materials and equipment frequently and regularly. Document corrective actions.',45,top-79,521,{size:10});
  }
  if(extra>=90){
   field('Notify the supervisor of unresolved hazards. Verify corrective measures before affected work resumes.',45,top-96,521,{size:10});
   field('Request a new review if work conditions or the assigned scope change.',45,top-113,521,{size:10});
  }
  if(extra>=150){
   label('SCOPE REVIEW',45,206,9);
   field('Confirm training and experience for each assigned activity. Review any change in duties with the',45,190,521,{size:10});
   field('employer before accepting work beyond this designation.',45,176,521,{size:10});
  }
  label('04    SIGNATURES',45,141,9);
  box(35,35,542,1,ink);
  label('G&E   /   FIELD OPERATIONS',35,21);
  label('DESIGNATION     •     1 / 1',478,21);
 }else{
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
 }
 for(const [role,x,label] of [
  ['director',40,'AUTHORIZED EMPLOYER REPRESENTATIVE / SAFETY DIRECTOR'],
  ['employee',322,'DESIGNATED COMPETENT PERSON'],
 ]){
  const signature=record.approvals[role];
  page.drawText(label,{x,y:d.activities?119:131,size:7.5,font:bold,color:ink});
  field(signature?.name,x,d.activities?97:118,250,{size:10,lines:2});
  for(const stroke of signatureStrokes(signature?.strokes)){
   const points=stroke.map(([a,b])=>d.activities?[a*135,b*45]:[a*205,b*24]);
   if(points.length===1){
    page.drawCircle({x:x+points[0][0],y:(d.activities?94:112)-points[0][1],size:.65,color:ink});
   }else{
    const path=points.map(([a,b],index)=>`${index?'L':'M'} ${a.toFixed(2)} ${b.toFixed(2)}`).join(' ');
    page.drawSvgPath(path,{x,y:(d.activities?94:112),borderColor:ink,borderWidth:1});
   }
  }
  page.drawLine({start:{x,y:d.activities?48:84},end:{x:x+250,y:d.activities?48:84},thickness:.5,color:rgb(.70,.75,.78)});
  page.drawText('Signature / Date',{x:d.activities?x+152:x,y:72,size:8,font,color:ink});
  field(signDate(d.signed_at),x+(d.activities?152:75),d.activities?58:72,100,{size:9});
 }
 pdf.setTitle('G&E | Competent Person Designation');
 pdf.setAuthor('G&E Safety Department');
 return pdf.save({useObjectStreams:false});
}
