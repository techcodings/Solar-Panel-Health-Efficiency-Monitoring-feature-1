import React from 'react'
import { format } from 'date-fns'
import { predictDaily } from '../api'
import LineChart from '../components/LineChart'

export default function Predict(){
  const [date,setDate] = React.useState(format(new Date(),'yyyy-MM-dd'))
  const [pred,setPred] = React.useState(null)
  const [series,setSeries] = React.useState([])
  const run = ()=>{
    predictDaily(date).then(r=>{
      setPred(r.data)
      setSeries([{x:date, pred:r.data.predicted_wh}])
    }).catch(console.error)
  }
  return <>
    <div className="card">
      <div className="row">
        <input className="date" type="date" value={date} onChange={e=>setDate(e.target.value)}/>
        <button className="btn" onClick={run}>Predict</button>
      </div>
      {pred && <div style={{marginTop:12}}>
        <div className="badge">Predicted (Wh): {Math.round(pred.predicted_wh)}</div>
        <div className="badge">Confidence: {pred.confidence}</div>
      </div>}
    </div>
    {series.length>0 && <LineChart data={series} series={[{dataKey:'pred', name:'Predicted Wh'}]}/>}
  </>
}
