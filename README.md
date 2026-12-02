# Small Chat — iPhone-inspired Liquid Glass Starter

Starter project untuk aplikasi messenger minimalis dengan nuansa iPhone: glass panels, blur, rounded UI, wallpaper dan bubble customization.

## Yang sudah bisa dicoba
- Responsive chat UI (desktop sidebar + mobile layout)
- Demo chat lokal dengan beberapa percakapan dan balasan demo
- Simpan pesan dan appearance ke `localStorage`
- Custom wallpaper, bubble style, accent color dan glass intensity
- Record voice note menggunakan MediaRecorder (izin microphone diperlukan)
- Attach file lokal (demo; belum upload ke cloud)
- Audio/video call screen dan preview kamera lokal (belum call antar akun)

## Belum aktif tanpa backend
Chat antar pengguna, akun/login, sinkronisasi realtime, upload media ke cloud, push notification, dan panggilan audio/video antar perangkat belum tersambung. Untuk itu perlu Supabase Auth/Database/Realtime/Storage, WebRTC signaling, serta STUN/TURN. UI call di starter ini adalah preview, bukan panggilan online yang sudah selesai.

## Jalankan
1. Extract ZIP.
2. Buka folder project.
3. Jalankan melalui local server (disarankan, karena ES modules dan microphone permission):
   - Jika ada Node.js: `npx serve .`
   - Atau pakai ekstensi Live Server di VS Code.
4. Buka alamat local server di browser. Untuk microphone, gunakan HTTPS atau localhost dan izinkan akses mic.

Di Android/Termux, masuk ke folder project lalu install Node.js jika belum tersedia, kemudian:
```bash
npx serve .
```

## Connect Supabase (next implementation step)
1. Buat project Supabase.
2. Copy `.env.example` menjadi `.env` dan isi URL + anon key.
3. Jalankan `supabase/schema.sql` pada SQL Editor.
4. Install `@supabase/supabase-js`, buat client di `scripts/services/supabase-client.js`, lalu implement Auth, membership-based RLS, Realtime message subscription, dan Storage upload.
5. Jangan pernah memasukkan service-role key ke frontend.
6. Aktifkan RLS dan buat policies sebelum menyimpan data real. SQL starter sengaja memberi peringatan karena policies harus disesuaikan dengan model membership.

## Audio/video call
- `scripts/modules/calling/webrtc.js`: helper PeerConnection dan local media.
- `scripts/modules/calling/signaling.js`: event contract untuk offer/answer/ICE/end.
- Implement signaling melalui Supabase Realtime channel yang private dan validasi user.
- Konfigurasi TURN diperlukan agar koneksi lebih reliable di jaringan seluler/NAT.
- Test dua akun pada dua perangkat dan jaringan berbeda.

## Folder map
```text
Small-Chat-Starter/
├── index.html
├── styles/app.css
├── scripts/app.js
├── scripts/config.js
├── scripts/services/supabase-client.js
├── scripts/modules/voice-note/recorder.js
├── scripts/modules/calling/{webrtc,signaling}.js
├── supabase/schema.sql
├── manifest.json
└── .env.example
```

## Production checklist
- Auth, email verification, profile and account recovery
- RLS policies for profiles/conversations/members/messages/calls
- Private Storage buckets + signed URLs and file validation
- Realtime message delivery, typing, read receipts, online presence
- Voice note upload/playback and cleanup of local object URLs
- WebRTC offer/answer/ICE signaling, TURN, call state and reconnection
- Push notifications, block/report, rate limiting, abuse handling
- Accessibility, error states, tests, privacy policy and backups
