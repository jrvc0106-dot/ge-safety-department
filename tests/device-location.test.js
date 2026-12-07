import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createDeviceLocation} from '../src/device-location.js';
test('granted location is reused and concurrent requests are deduplicated',async()=>{
 let calls=0;const position={coords:{latitude:26,longitude:-80}};
 const get=createDeviceLocation({secure:()=>true,nav:{permissions:{query:async()=>({state:'granted'})},geolocation:{getCurrentPosition(ok){calls++;queueMicrotask(()=>ok(position))}}}});
 assert.deepEqual(await Promise.all([get(),get()]),[position,position]);assert.equal(await get(),position);assert.equal(calls,1);
});
test('denial never prompts and permission can be restored',async()=>{
 let state='denied',calls=0;const position={coords:{latitude:26,longitude:-80}};
 const get=createDeviceLocation({secure:()=>true,nav:{permissions:{query:async()=>({state})},geolocation:{getCurrentPosition(ok){calls++;ok(position)}}}});
 assert.equal(await get({requestPermission:true}),null);assert.equal(calls,0);state='granted';assert.equal(await get(),position);
});
test('temporary location error does not permanently block GPS',async()=>{
 let calls=0;const position={coords:{latitude:26,longitude:-80}};
 const get=createDeviceLocation({secure:()=>true,nav:{permissions:{query:async()=>({state:'granted'})},geolocation:{getCurrentPosition(ok,fail){if(++calls===1)fail({code:2});else ok(position)}}}});
 assert.equal(await get(),null);assert.equal(await get(),position);
});
test('permission is never requested silently without foreground authorization',async()=>{
 let calls=0;const get=createDeviceLocation({secure:()=>true,nav:{permissions:{query:async()=>({state:'prompt'})},geolocation:{getCurrentPosition(){calls++}}}});
 assert.equal(await get(),null);assert.equal(calls,0);
});
