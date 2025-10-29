import React, {useEffect, useState} from 'react'
import axios from 'axios'
import TraderList from './TraderList'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function Dashboard(){
  const [account, setAccount] = useState(null)
  const [series, setSeries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    async function load(){
      try{
        const a = await axios.get('/api/account')
        const s = await axios.get('/api/simulate70_30')
        setAccount(a.data)
        setSeries(s.data.series)
      }catch(e){ console.error(e) } finally { setLoading(false) }
    }
    load()
  },[])

  async function notify(type){
    try{
      await axios.post('/api/notify', { type })
      alert('Notificación enviada (mock). Ver logs del servidor mock.')
    }catch(e){ alert('Error mock') }
  }

  if(loading) return <div className="card">Cargando...</div>

  return (
    <div>
      <div className="top-cards">
        <div className="card">
          <div className="small">Balance Inicial</div>
          <div style={{fontSize:20,fontWeight:800}}>${account.initial.toLocaleString()}</div>
        </div>
        <div className="card">
          <div className="small">Valor Actual</div>
          <div style={{fontSize:20,fontWeight:800}}>${account.current.toLocaleString()}</div>
        </div>
        <div className="card">
          <div className="small">Drawdown Máx</div>
          <div style={{fontSize:20,fontWeight:800}}>{account.drawdown}%</div>
        </div>
      </div>

      <div style={{display:'flex',gap:12,marginTop:12}}>
        <div style={{flex:2}} className="card">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
            <h3 style={{fontSize:18,fontWeight:700}}>Evolución - Estrategia 70/30</h3>
            <div>
              <button className="btn-buy" style={{marginRight:8}} onClick={()=>notify('telegram')}>Telegram</button>
              <button className="btn-sell" onClick={()=>notify('email')}>Email</button>
            </div>
          </div>
          <div className="graph-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={series} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)"/>
                <XAxis dataKey="day" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip contentStyle={{background:'#111827', color:'#fff'}}/>
                <Line type="monotone" dataKey="balance" stroke="#39FF14" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="withdrawals" stroke="#FF00FF" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{flex:1}} className="card">
          <h3 style={{fontSize:18,fontWeight:700}}>Traders</h3>
          <TraderList />
        </div>
      </div>

      <div className="footer card" style={{marginTop:12}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div className="small">Modo demo activo · Moneda: USD</div>
          <div className="small">Prueba antes de pasar a real</div>
        </div>
      </div>
    </div>
  )
}
