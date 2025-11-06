import React from 'react'
import LineChart from '../components/LineChart'
import { imageryIndices } from '../api'

export default function Imagery(){
  const [nir,setNir] = React.useState('0.5,0.6,0.45,0.52')
  const [red,setRed] = React.useState('0.2,0.25,0.22,0.24')
  const [swir2,setSwir2] = React.useState('0.1,0.35,0.18,0.21')
  const [out,setOut] = React.useState(null)

  const run = ()=>{
    const parse = s => s.split(',').map(x=>parseFloat(x.trim())).filter(x=>!Number.isNaN(x))
    imageryIndices(parse(nir), parse(red), parse(swir2)).then(r=> setOut(r.data)).catch(console.error)
  }

  const mkSeries = (arr, name)=> arr?.map((v,i)=>({x:i,[name]:v})) || []

  return <>
    <div className="card">
      <div className="grid cols-3">
        <div><label> NIR <input className="input" value={nir} onChange={e=>setNir(e.target.value)}/></label></div>
        <div><label> RED <input className="input" value={red} onChange={e=>setRed(e.target.value)}/></label></div>
        <div><label> SWIR2 <input className="input" value={swir2} onChange={e=>setSwir2(e.target.value)}/></label></div>
      </div>
      <div style={{marginTop:12}}><button className="btn" onClick={run}>Compute NDVI/NBR</button></div>
    </div>
    {out && <>
      <LineChart data={mkSeries(out.ndvi,'ndvi')} series={[{dataKey:'ndvi'}]} />
      <LineChart data={mkSeries(out.nbr,'nbr')} series={[{dataKey:'nbr'}]} />
    </>}
  </>
}
