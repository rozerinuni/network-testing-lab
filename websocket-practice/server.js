const WebSocket = require('ws'); //websocket kütüphanesini dahil et

// WebSocket sunucusunu olustur. 127.0.0.1 kendimizi temsil eden loopback IP adresi
//8080 sunucunun bağlantıları dinleyeceği port numarası
//wss oluşturduğum sunucuyu temsil eden değişken
const wss = new WebSocket.Server({
    host: '127.0.0.1', //bina no
    port: 8080 //daire no
});

console.log('WebSocket sunucusu baslatildi: ws://127.0.0.1:8080');

wss.on('connection', (ws) => { //client ile baglanti olusturuldugunda bu kod tetikleniyor (event-driven)

    console.log('Yeni bir istemci baglandi.');

    //ws.on('message') ile istemciden gelen mesajları dinliyoruz
    //gelen mesajı terminale yazdırıyoruz ve tekrar istemciye gönderiyoruz (echo server)
    ws.on('message', (message) => {
        console.log('Alinan mesaj:', message.toString());

        ws.send(message.toString());
    });

    ws.on('close', () => {
        console.log('Istemcinin baglantisi kapandi.');
    });

});