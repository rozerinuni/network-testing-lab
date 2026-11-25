# Network Project - notlar

## Deneme 02 — WebSocket Echo Server

25.11.2026

**Amaç:** WebSocket bağlantısı kurdum, veri iletişimini ve bağlantının sonlandırılmasını Wireshark ile analiz ettim

### Kullanılan araçlar

- Node.js
- npm
- ws kütüphanesi
- Visual Studio Code
- Wireshark

### Test ortamı

- Bağlantı türü: Loopback
- IP adresi: 127.0.0.1
- Sunucu portu: 8080
- İstemci portu: 62181
- Wireshark filtresi: tcp.port == 8080

### Deney sonuçları

| Ölçüm | Sonuç |
|---|---|
| Görüntülenen paket sayısı | 19 |
| TCP handshake süresi | 0,207 ms |
| HTTP Upgrade süresi | 1,920 ms |
| Mesaj RTT | 2,085 ms |
| Bağlantı yaşam döngüsü | 10,698 ms |
| Mesaj boyutu | 15 byte |

### Gözlemler

- TCP Three-Way Handshake 
- HTTP 101 Switching Protocols http'den websocket'a geçtik --> "Seninle HTTP üzerinden bağlantı kurdum ama bu bağlantıyı WebSocket iletişimine dönüştürmek istiyorum."
- WebSocket üzerinden gönderilen mesaj sunucudan geri alındı
- İstemciden sunucuya gönderilen WebSocket çerçevesinde masking 
- WebSocket ve TCP bağlantıları düzgün şekilde sonlandı

### Sınırlılıklar

bu deneme aynı bilgisayar üzerinde gerçekleştiği için ölçümler gerçek oyun performanısını ve internet koşullarını temsil etmez. tek bağlantı üzerinde yapılan ön çalışma 
