import { useEffect, useMemo, useState } from 'react'
import GeoMap from './components/GeoMap'
import { useGeoStore } from './hooks/useGeoStore'
import { GeoNote } from './types'
import { Geolocation } from '@capacitor/geolocation'
import { distanceMeters } from './lib/utils'

export default function App() {
  const { items, add, remove, loading } = useGeoStore()
  const [pos, setPos] = useState<{lat:number;lng:number} | null>(null)
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [radius, setRadius] = useState(0) // meters (0 = off)

  useEffect(() => {
    (async () => {
      try {
        const perm = await Geolocation.requestPermissions()
        const cur = await Geolocation.getCurrentPosition({ enableHighAccuracy: true })
        setPos({ lat: cur.coords.latitude, lng: cur.coords.longitude })
      } catch (e:any) {
        alert('Không lấy được vị trí. Hãy cấp quyền Location cho ứng dụng.\n' + e?.message)
        // Fallback: default to HCMC center
        setPos({ lat: 10.776, lng: 106.700 })
      }
    })()
  }, [])

  const filtered = useMemo(() => {
    if (!pos || radius<=0) return items
    return items.filter(n => distanceMeters(pos, {lat:n.lat,lng:n.lng}) <= radius)
  }, [items, pos, radius])

  const onCheckIn = async () => {
    try {
      const cur = await Geolocation.getCurrentPosition({ enableHighAccuracy: true })
      const n = add({
        title: title.trim() || 'Check-in',
        message: message.trim(),
        lat: cur.coords.latitude,
        lng: cur.coords.longitude
      })
      setTitle(''); setMessage('')
    } catch (e:any) {
      alert('Không lấy được vị trí hiện tại: ' + e?.message)
    }
  }

  const openExternalMap = (n: GeoNote) => {
    const ua = navigator.userAgent || ''
    const isIOS = /iPad|iPhone|iPod/.test(ua)
    const url = isIOS
      ? `http://maps.apple.com/?ll=${n.lat},${n.lng}&q=${encodeURIComponent(n.title)}`
      : `https://www.google.com/maps?q=${n.lat},${n.lng}`
    window.open(url, '_blank')
  }

  return (
    <div className="container">
      <header className="header">
        <h1>📍 Geo Notes</h1>
        <div className="toolbar">
          <select className="input" value={radius} onChange={e=>setRadius(parseInt(e.target.value))}>
            <option value="0">Lọc theo bán kính: tắt</option>
            <option value="100">100 m</option>
            <option value="250">250 m</option>
            <option value="500">500 m</option>
            <option value="1000">1 km</option>
            <option value="2000">2 km</option>
          </select>
        </div>
      </header>

      <div className="grid">
        <div>
          {pos && <GeoMap center={[pos.lat, pos.lng]} notes={filtered} radiusMeters={radius||undefined} />}
        </div>

        <div className="card">
          <h3>Check-in</h3>
          <label className="meta">Tiêu đề</label>
          <input className="input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Ví dụ: Cổng trường" />
          <div style={{height:8}} />
          <label className="meta">Ghi chú</label>
          <textarea className="textarea" rows={3} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Ví dụ: Đi học sớm" />
          <div style={{height:8}} />
          <div className="toolbar">
            <button className="btn" onClick={onCheckIn}>✅ Check-in (lưu vị trí hiện tại)</button>
          </div>

          <hr style={{border:'none', borderTop:'1px solid #2b3240', margin:'12px 0'}} />

          <h3>Danh sách ghi chú ({filtered.length}/{items.length})</h3>
          <div className="list">
            {filtered.map(n => (
              <div className="item" key={n.id}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:8}}>
                  <div>
                    <div style={{fontWeight:700}}>{n.title}</div>
                    <div className="meta">{new Date(n.createdAt).toLocaleString()}</div>
                    <div className="meta">lat: {n.lat.toFixed(5)} | lng: {n.lng.toFixed(5)}</div>
                    {n.message && <div style={{marginTop:6}}>{n.message}</div>}
                  </div>
                  <div style={{display:'flex', gap:6}}>
                    <button className="btn secondary" onClick={()=>openExternalMap(n)}>🗺️ Mở Maps</button>
                    <button className="btn danger" onClick={()=>remove(n.id)}>🗑️ Xoá</button>
                  </div>
                </div>
              </div>
            ))}
            {filtered.length===0 && <div className="meta">Chưa có ghi chú trong bán kính đã chọn.</div>}
          </div>
        </div>
      </div>

      <footer>Built with Vite + React + Capacitor + Leaflet</footer>
    </div>
  )
}
