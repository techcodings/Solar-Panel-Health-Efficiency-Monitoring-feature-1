import React from 'react'
import { useDropzone } from 'react-dropzone'

export default function FileUpload({onFile}){
  const {getRootProps,getInputProps,isDragActive} = useDropzone({onDrop: files => onFile?.(files[0])})
  return <div className="card" {...getRootProps()} style={{border:'1px dashed #2e4a30',textAlign:'center',padding:'26px'}}>
    <input {...getInputProps()} />
    {isDragActive ? <p>Drop the file here...</p> : <p>Drag & drop sensor CSV here, or click to select</p>}
  </div>
}
