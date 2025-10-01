export function nanoid(size = 12) {
  const ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz-'
  let id = ''
  for (let i=0;i<size;i++) id += ALPHABET[Math.floor(Math.random() * ALPHABET.length)]
  return id
}

export function distanceMeters(a:{lat:number;lng:number}, b:{lat:number;lng:number}) {
  const toRad = (x:number)=> x*Math.PI/180
  const R = 6371e3
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const la1 = toRad(a.lat)
  const la2 = toRad(b.lat)
  const sinDLat = Math.sin(dLat/2)
  const sinDLng = Math.sin(dLng/2)
  const h = sinDLat*sinDLat + Math.cos(la1)*Math.cos(la2)*sinDLng*sinDLng
  return 2*R*Math.asin(minmax(Math.sqrt(h),0,1))
}
function minmax(v:number, min:number, max:number){ return Math.max(min, Math.min(max, v)) }
