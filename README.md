# 📍 Geo Notes — Vite + React + Capacitor + Leaflet

Ứng dụng "Ghi chú theo vị trí" (Geo-Notes) đạt yêu cầu đề tài #2:

## ✅ Tính năng tối thiểu
- **Check-in**: Lưu ghi chú + toạ độ GPS hiện tại (lat/lng).
- **Danh sách ghi chú**: Xem tất cả điểm đã lưu.
- **Bản đồ**: Hiển thị các điểm trên bản đồ (Leaflet + OpenStreetMap).

## ✨ Mở rộng
- **Lọc theo bán kính** (100m → 2km) quanh vị trí hiện tại.
- **Mở Google Maps/Apple Maps** để dẫn đường đến điểm đã lưu.
- **Xoá ghi chú**.

## Công nghệ
- React + Vite + TypeScript
- Capacitor: `@capacitor/geolocation`, `@capacitor/preferences`
- Bản đồ: `leaflet`, `react-leaflet`

## Chạy dự án (web)
```bash
npm install
npm run dev
```

> Trên web, trình duyệt sẽ yêu cầu cấp quyền **location**. Hãy bấm **Allow**.

## Build mobile (Android/iOS)
```bash
npx cap init "Geo Notes" com.example.geonotes --web-dir=dist
npx cap add android
# (trên macOS)
npx cap add ios

npm run build
npx cap sync
npx cap open android   # hoặc npx cap open ios
```

## Cấu trúc chính
- `src/App.tsx` — UI chính: check-in, danh sách, mở maps, lọc bán kính, hiển thị bản đồ.
- `src/components/GeoMap.tsx` — bản đồ Leaflet + markers.
- `src/hooks/useGeoStore.ts` — state + persistence.
- `src/lib/storage.ts` — lưu/đọc `Preferences` (key: `geo_notes_items_v1`).

## Ghi chú
- Nếu vị trí không lấy được, app fallback về toạ độ trung tâm TP.HCM để vẫn render bản đồ.
- Apple Maps dùng trên iOS; Google Maps dùng trên Android & web.
