# Widzz AI

Hewan peliharaan virtual (gaya Tamagotchi) dengan chat AI. Tanpa build step: HTML, CSS, JS biasa.

## Struktur
- `index.html` : kerangka halaman
- `style.css`  : semua gaya (tema terang/gelap otomatis)
- `app.js`     : logika game, chat, toko, profil, ikon SVG
- `config.js`  : isi `WIDZZ_ENDPOINT` untuk chat AI
- `server.example.js` : contoh backend proxy ke Claude API

## Menjalankan
    npx serve .        # atau: python3 -m http.server 8000

## Chat AI
Tanpa konfigurasi, chat memakai balasan bawaan berbasis aturan.
Untuk AI sungguhan: jalankan `ANTHROPIC_API_KEY=... node server.example.js`,
lalu isi `window.WIDZZ_ENDPOINT = 'http://localhost:8787'` di `config.js`.

## Peta kode (app.js)
- `D` / `S` : state dan penyimpanan (localStorage kunci `widzz`)
- `petRaw()` : gambar karakter per tahap evolusi (SVG)
- `FOODS`, `SKINS`, `ACCS`, `BADGES` : data toko dan lencana
- `E` + `walk()` : pengubah emoji menjadi ikon SVG
- `ai()` / `send()` : chat
- `startGame()` : mini game Tangkap Bintang
