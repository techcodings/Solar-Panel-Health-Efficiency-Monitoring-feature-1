import React from 'react'
import Papa from 'papaparse'
import FileUpload from '../components/FileUpload'
import DataTable from '../components/DataTable'
import { uploadSensors } from '../api'

export default function Sensors(){
  const [rows,setRows] = React.useState([])
  const [serverPath,setServerPath] = React.useState('')
  const onFile = (file)=>{
    Papa.parse(file, { header:true, dynamicTyping:true, skipEmptyLines:true,
      complete: (res)=> setRows(res.data.slice(0,50)) // preview first 50
    })
    uploadSensors(file).then(r=> setServerPath(r.data.stored)).catch(console.error)
  }
  return <>
    <FileUpload onFile={onFile}/>
    {serverPath && <div className="badge">Uploaded to: {serverPath}</div>}
    {rows.length>0 && <DataTable rows={rows} columns={[
      {key:'timestamp',label:'timestamp'},
      {key:'ghi',label:'ghi'},
      {key:'temp',label:'temp'},
      {key:'wind',label:'wind'},
      {key:'dc_power',label:'dc_power'},
    ]}/>}
  </>
}
