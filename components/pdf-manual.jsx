"use client";
import {useEffect,useRef,useState} from "react";
export default function PdfManual(){
 const [url,setUrl]=useState("");
 const [status,setStatus]=useState("Checking the original PDF…");
 const [open,setOpen]=useState(false);
 const local=useRef("");
 useEffect(()=>{
  let cancelled=false;
  (async()=>{for(const path of ["/roots-three-brand-manual.pdf","/public/roots-three-brand-manual.pdf"]){try{const response=await fetch(path,{method:"HEAD"});if(response.ok&&response.headers.get("content-type")?.includes("application/pdf")){if(!cancelled&&!local.current){setUrl(path);setStatus("The brand manual is available to open or download.");}return;}}catch{}}
   if(!cancelled&&!local.current)setStatus("The original PDF is not available on this deployment. You can choose a local copy below.");
  })();
  return ()=>{cancelled=true;if(local.current)URL.revokeObjectURL(local.current);};
 },[]);
 function choose(event){const file=event.target.files?.[0];if(!file)return;if(file.type!=="application/pdf"&&!/\.pdf$/i.test(file.name)){setStatus("Please choose a PDF file.");return;}if(local.current)URL.revokeObjectURL(local.current);local.current=URL.createObjectURL(file);setUrl(local.current);setOpen(false);setStatus("The brand manual is available to open or download.");}
 return <div className="manual-box"><h2>Brand manual 2026.</h2><p className="status" role="status">{status}</p>{url&&<div className="action-row"><a className="action primary" href={url} target="_blank" rel="noopener">Open PDF ↗</a><a className="action" href={url} download="roots-three-brand-manual.pdf">Download PDF ↓</a><button type="button" className="action" aria-expanded={open} aria-controls="pdf-viewer" onClick={()=>setOpen(v=>!v)}>{open?"Hide PDF":"View PDF here"}</button></div>}<label htmlFor="local-pdf">Choose a local copy of the manual</label><br/><input className="local-file" id="local-pdf" type="file" accept="application/pdf,.pdf" onChange={choose}/>{open&&<iframe id="pdf-viewer" className="viewer" title="Roots Three original brand manual" src={url+"#view=FitH"}/>}<p className="status">If your device does not support embedded PDFs, use Open PDF.</p></div>;
}
