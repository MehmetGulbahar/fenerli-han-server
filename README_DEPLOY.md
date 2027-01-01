# Fenerli Han — Ücretsiz Oda Sunucusu Kurulumu (2 Dakika)

Bu klasör (`server/`), dünyanın her yerinden 4G/Wi-Fi üzerinden **4 haneli Oda Kodu (`4821`)** ile arkadaşlarınla (ör. kız arkadaşınla) ek hiçbir uygulama kurmadan oynamanı sağlayan hafif WebSocket sunucusudur.

## Ücretsiz Yayınlama (Render.com)
1. Bu `server/` klasörünü GitHub'a yükle (veya yeni bir repo aç).
2. [Render.com](https://render.com) → **New + → Web Service** → reponu seç:
   - **Root Directory:** `server` (eğer tüm projeyi yüklediysen)
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** **Free**
3. Render sana `https://senin-uygulaman.onrender.com` gibi bir adres verir.
4. Oyunda **`☰ Menü → Online & Co-op`** kısmındaki **Sunucu** kutusuna `wss://senin-uygulaman.onrender.com` yazman yeterli!
   - Sen **`Oda Kur`** dersin → ekranda **`4821`** gibi 4 haneli kod çıkar.
   - Kız arkadaşın kendi telefonunda aynı sunucu adresini 1 kere girer, **`4821`** kodunu yazıp **`Katıl`** der — anında aynı 3D çiftliktesiniz!
