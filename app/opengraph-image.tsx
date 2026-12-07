import { ImageResponse } from 'next/og'
export const runtime='edge'
export const alt='Juniper Kitchen — a table worth gathering around. Restaurant concept by NRG.'
export const size={width:1200,height:630}
export const contentType='image/png'
export default function Image(){
 return new ImageResponse(
  <div style={{width:'100%',height:'100%',display:'flex',background:'#f6f3eb',color:'#344537',padding:48}}>
   <div style={{display:'flex',flexDirection:'column',justifyContent:'space-between',border:'2px solid #b9bfb1',padding:50,flex:1}}>
    <div style={{display:'flex',alignItems:'center',fontSize:25,letterSpacing:8}}>JUNIPER KITCHEN</div>
    <div style={{display:'flex',flexDirection:'column',fontSize:70,lineHeight:1.13,letterSpacing:-3}}><span>A table worth</span><span>gathering around.</span></div>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',fontSize:20}}><span>Seasonal dining · Fictional restaurant concept</span><span>DESIGNED BY NRG</span></div>
   </div>
  </div>,size)
}
