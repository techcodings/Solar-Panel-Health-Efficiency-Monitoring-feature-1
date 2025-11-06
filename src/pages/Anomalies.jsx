import React from 'react'
import DataTable from '../components/DataTable'
import LineChart from '../components/LineChart'
import { detectAnomalies } from '../api'

export default function Anomalies(){
  const [rows,setRows] = React.useState([{ghi:800,temp:28,wind:3.1,dc_power:12000}])
  const [scores,setScores] = React.useState([])
  const addRow = ()=> setRows([...rows, {ghi:500,temp:26,wind:2.0,dc_power:7000}])
  const run = ()=>{
    detectAnomalies(rows).then(r=>{
      const out = r.data.labels?.map((l,i)=>({x:i, score:r.data.scores[i], label:l})) || []
      setScores(out)
    }).catch(console.error)
  }
  return <>
    <div className="card">
      <div className="row">
        <button className="btn" onClick={addRow}>Add Row</button>
        <button className="btn" onClick={run}>Detect</button>
      </div>
    </div>
    <DataTable rows={rows} columns={[
      {key:'ghi',label:'GHI'}, {key:'temp',label:'Temp'}, {key:'wind',label:'Wind'}, {key:'dc_power',label:'DC Power'}
    ]}/>
    {scores.length>0 && <LineChart data={scores} series={[{dataKey:'score',name:'score'}]}/>}
  </>
}
