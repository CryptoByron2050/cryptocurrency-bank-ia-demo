import React from 'react'

export default function Sidebar(){
  return (
    <aside className="sidebar fixed left-6 top-6 bottom-6 card">
      <h2 className="text-xl font-bold mb-4">Cryptocurrency Bank IA</h2>
      <nav>
        <a className="nav-item" href="#">Dashboard</a>
        <a className="nav-item" href="#">Copytrading</a>
        <a className="nav-item" href="#">Estrategia 70/30</a>
        <a className="nav-item" href="#">Configuración</a>
      </nav>
      <div style={{marginTop:20}}>
        <div className="small">Demo Mode</div>
        <div className="card" style={{marginTop:8}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div>
              <div className="small">Balance</div>
              <div style={{fontWeight:800,fontSize:18}}>$100,000</div>
            </div>
            <div>
              <button className="notify-btn" onClick={()=>alert('Demo: notificaciones activas (mock)')}>Notifs</button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
