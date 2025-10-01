import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { GeoNote } from '../types'
import { useEffect } from 'react'

// Fix default marker paths for bundlers

// Fix icon mặc định cho Marker bằng link CDN thay vì import file cục bộ
let DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})
L.Marker.prototype.options.icon = DefaultIcon


type Props = {
  center: [number, number]
  notes: GeoNote[]
  radiusMeters?: number
}

export default function GeoMap({ center, notes, radiusMeters }: Props) {
  return (
    <MapContainer center={center} zoom={15} scrollWheelZoom className="card leaflet-container">
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {radiusMeters && radiusMeters>0 && (
        <Circle center={center} radius={radiusMeters} pathOptions={{ color: '#4f8cff' }} />
      )}
      {notes.map(n => (
        <Marker key={n.id} position={[n.lat, n.lng]}>
          <Popup>
            <b>{n.title || 'No title'}</b><br/>
            {n.message && <span>{n.message}<br/></span>}
            <small>{new Date(n.createdAt).toLocaleString()}</small>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
