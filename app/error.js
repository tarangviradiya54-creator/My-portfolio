"use client"
import React from 'react'
import Link from 'next/link'

export default function GlobalError({ error, reset }) {
  console.error('Unhandled error (app/error):', error)
  return (
    <html>
      <body>
        <div style={{minHeight: '100vh',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',padding:24}}>
          <h1 style={{fontSize:22,marginBottom:12}}>Something went wrong</h1>
          <p style={{color:'#555',maxWidth:600,textAlign:'center',marginBottom:18}}>An unexpected error occurred while rendering this page. You can try to reload or go back to the homepage.</p>
          <div style={{display:'flex',gap:12}}>
            <button onClick={() => reset()} style={{padding:'10px 14px',borderRadius:8,border:'1px solid #111',background:'#111',color:'#fff',cursor:'pointer'}}>Try again</button>
            <Link href="/" style={{padding:'10px 14px',borderRadius:8,border:'1px solid rgba(0,0,0,0.08)',background:'transparent',color:'#111',textDecoration:'none'}}>Home</Link>
          </div>
        </div>
      </body>
    </html>
  )
}
