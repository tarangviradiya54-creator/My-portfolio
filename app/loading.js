"use client"
import React from 'react'

export default function Loading() {
  return (
    <div style={{minHeight:'60vh',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <div style={{textAlign:'center',color:'#666'}}>
        <div className="spinner" style={{width:36,height:36,borderRadius:999,border:'4px solid rgba(0,0,0,0.08)',borderTop:'4px solid #111',margin:'0 auto 12px',animation:'spin 1s linear infinite'}}></div>
        <div>Loading…</div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg);} }`}</style>
    </div>
  )
}
