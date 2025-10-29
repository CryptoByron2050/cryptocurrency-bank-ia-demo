import React, {useEffect, useState} from 'react'
import axios from 'axios'

export default function TraderList(){
  const [traders, setTraders] = useState([])
  useEffect(()=>{
    axios.get('/api/traders').then(r=>setTraders(r.data.traders)).catch(()=>{})
  },[])

  async function copyTrader(t){
    try{
      await axios.post('/api/copy', { trader: t.id })
      alert('Copy started (mock) for ' + t.name)
    }catch(e){ alert('Error mock') }
  }

  return (
    <div>
      {traders.map(t=>(
        <div key={t.id} className="trader-item">
          <div>
            <div style={{fontWeight:700}}>{t.name}</div>
            <div className="small">ROI {t.roi}% · {t.trades} ops</div>
          </div>
          <div style={{display:'flex',gap:8}}>
            <button className="btn-buy" onClick={()=>copyTrader(t)}>Copiar</button>
          </div>
        </div>
      ))}
    </div>
  )
}
