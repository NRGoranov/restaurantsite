import { NextResponse } from 'next/server'
export const dynamic='force-dynamic'
// Only the isolated founder stack can be targeted. Never enable on Vercel.
const target='http://127.0.0.1:3210/api/widget/juniper-demo-widget/booking'
function enabled(){return process.env.NRG_LOCAL_DEMO_BOOKING==='true'&&!process.env.VERCEL}
export function GET(){return NextResponse.json({enabled:enabled()},{headers:{'cache-control':'no-store'}})}
export async function POST(request:Request){
 if(!enabled())return NextResponse.json({error:'Disabled'},{status:403})
 const host=request.headers.get('host')||''
 const origin=request.headers.get('origin')||''
 if(!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)||origin!=='http://'+host)return NextResponse.json({error:'Local browser only'},{status:403})
 const length=Number(request.headers.get('content-length')||0)
 if(length>4096)return NextResponse.json({error:'Invalid request'},{status:400})
 const raw=await request.text();if(raw.length>4096)return NextResponse.json({error:'Invalid request'},{status:400})
 let v:any;try{v=JSON.parse(raw)}catch{return NextResponse.json({error:'Invalid JSON'},{status:400})}
 if(!v||typeof v!=='object'||!/^([A-Za-z0-9_-]){16,128}$/.test(v.guestSession||'')||!/^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.test(v.requestId||'')||!['en','bg'].includes(v.locale)||!Number.isInteger(v.partySize)||v.partySize<1||v.partySize>12||typeof v.localStart!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v.localStart)||typeof v.guestName!=='string'||!v.guestName.trim()||v.guestName.length>120||typeof v.guestPhone!=='string'||!/^\+[1-9][0-9]{6,14}$/.test(v.guestPhone))return NextResponse.json({error:'Invalid request'},{status:400})
 try{const r=await fetch(target,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({guestSession:v.guestSession,requestId:v.requestId,locale:v.locale,partySize:v.partySize,localStart:v.localStart,guestName:v.guestName,guestPhone:v.guestPhone}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)})
 if(r.status!==202)return NextResponse.json({error:'Booking service unavailable'},{status:r.status===429?429:503})
 const data=await r.json();return NextResponse.json({conversationId:data.conversationId},{status:202,headers:{'cache-control':'no-store'}})
 }catch{return NextResponse.json({error:'Isolated CRM unavailable'},{status:503})}
}
