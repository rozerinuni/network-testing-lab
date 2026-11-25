const WebSocket = require('ws');

//sunucu bağlantı noktasına bağlanmaya çalışıyoruz
//ws:// websocket protokolünü temsil ediyor hhtp gibi
const ws = new WebSocket('ws://127.0.0.1:8080');

//ws.on('open') ile sunucuya bağlandığımızda mesaj gönder
ws.on('open', () => {
    console.log('Sunucuya baglanildi.');

    ws.send('Merhaba sunucu!');
    console.log('Mesaj gonderildi.');
});

//ws.on('message') sunucudan gelen mesajı dinle
//gelen mesajı terminale yazdır ve bağlantıyı kapat
ws.on('message', (message) => {
    console.log('Sunucudan gelen cevap:', message.toString());

    ws.close();
});

ws.on('close', () => {
    console.log('Baglanti kapatildi.');
});

ws.on('error', (error) => {
    console.log('Baglanti hatasi:', error.message);
});