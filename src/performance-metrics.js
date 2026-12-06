const sessionKey='ge_perf_session_v1';
const acceptedMetrics=new Set(['lcp','inp','cls','fcp','load','pdf_action','pdf_failure','pdf_cancelled']);
function sessionId(){try{let id=sessionStorage.getItem(sessionKey);if(!id){id=crypto.randomUUID();sessionStorage.setItem(sessionKey,id)}return id}catch{return crypto.randomUUID()}}
function deviceCategory(){const width=globalThis.screen?.width||globalThis.innerWidth||0;return width>=700&&width<=1400?'tablet':width<700?'phone':width>1400?'desktop':'other'}
export async function recordPerformanceMetric(db,{projectId,userId,page,duration,metric='load',attemptId}={}){
 if(!db||!projectId||!userId||!page||!acceptedMetrics.has(metric)||!Number.isFinite(duration)||duration<0)return;
 const value=Math.min(120000,Math.round(duration*10)/10);
 try{await db.from('app_performance_events').upsert({project_id:projectId,user_id:userId,session_id:attemptId||sessionId(),page:String(page).slice(0,80),metric,metric_value:value,device_category:deviceCategory()},{onConflict:'project_id,user_id,session_id,page,metric'})}catch{}
}
export async function recordPageLoad(db,{projectId,userId,page,duration}={}){
 return recordPerformanceMetric(db,{projectId,userId,page,duration,metric:'load'});
}

// Each PDF attempt has its own identifier. Preserve repeated failures and timing
// samples without changing the existing database schema or page-load contract.
export function createPdfAttemptRecorder(db,{projectId,userId,page,action,now=()=>performance.now(),id=()=>crypto.randomUUID()}={}){
 if(!projectId||!userId||!page||!['view','download','share','save'].includes(action))return ()=>{};
 let started,attempt;
 try{started=now();attempt=id()}catch{return ()=>{}};
 let finished=false;
 return (outcome='action')=>{
  if(finished)return;finished=true;
  const metric=outcome==='failure'?'pdf_failure':outcome==='cancelled'?'pdf_cancelled':'pdf_action';
  try{
   const duration=Math.max(0,now()-started);
   void recordPerformanceMetric(db,{projectId,userId,page:String(page).slice(0,65)+':'+action,duration,metric,attemptId:attempt}).catch(()=>{});
  }catch{}
 };
}
