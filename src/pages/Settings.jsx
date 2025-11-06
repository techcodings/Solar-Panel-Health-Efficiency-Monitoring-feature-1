import React from 'react'
import { API_BASE } from '../api'
export default function Settings(){
  const [base,setBase] = React.useState(API_BASE)
  return <div className="card">
    <h3>Connections</h3>
    <div className="row">
      <input className="input" value={base} onChange={e=>setBase(e.target.value)} />
      <div className="badge">Set `VITE_API_BASE` to change</div>
    </div>
    <p style={{opacity:.8,marginTop:10}}>CORS: ensure your FastAPI allows http://localhost:5177 while developing.</p>
  </div>
}
