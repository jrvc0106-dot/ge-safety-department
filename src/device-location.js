// Coordinates remain in memory only. The OS/browser owns permission persistence.
export function createDeviceLocation({nav=globalThis.navigator,secure=()=>globalThis.isSecureContext,now=()=>Date.now(),maxAge=60000}={}){
 let pending=null,cached=null,lastDenied=0;
 return async function getDeviceLocation({requestPermission=false}={}){
  if(!secure()||!nav?.geolocation)return null;
  let permission;
  try{permission=(await nav.permissions?.query({name:'geolocation'}))?.state}catch{}
  if(permission==='denied'){cached=null;return null}
  if(!requestPermission&&permission!=='granted')return null;
  if(permission==='granted'&&cached&&now()-cached.at<=maxAge)return cached.position;
  if(pending)return pending;
  if(permission!=='granted'&&lastDenied&&now()-lastDenied<60000)return null;
  pending=new Promise(resolve=>{
   let done=false;
   const finish=position=>{if(done)return;done=true;clearTimeout(timer);resolve(position)};
   const timer=setTimeout(()=>finish(null),8500);
   try{nav.geolocation.getCurrentPosition(position=>{
    if(done)return;
    const c=position?.coords;
    if(!Number.isFinite(c?.latitude)||!Number.isFinite(c?.longitude))return finish(null);
    cached={position,at:now()};finish(position);
   },error=>{if(error?.code===1){lastDenied=now();cached=null}finish(null)},{enableHighAccuracy:false,maximumAge:maxAge,timeout:7500})}catch{finish(null)}
  });
  try{return await pending}finally{pending=null}
 };
}
export const getDeviceLocation=createDeviceLocation();
