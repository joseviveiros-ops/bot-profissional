const WhatsAppWeb = require('whatsapp-web.js');
const fs = require('fs');
const axios = require('axios');

const client = new WhatsAppWeb.Client();

client.on('qr', (qr) => {
    console.log('QR RECEIVED', qr); // Generate and scan this QR code with your phone
});

client.on('ready', () => {
    console.log('Client is ready!');
});

client.on('message', async message => {
    if (message.body.startsWith('!sticker')) {
        const media = await message.downloadMedia();
        if (media) {
            const imageBuffer = Buffer.from(media.data, 'base64');
            const filePath = `./stickers/${Date.now()}.webp`;
            fs.writeFileSync(filePath, imageBuffer);
            client.sendMessage(message.from, { sendMedia: fs.readFileSync(filePath) });
            fs.unlinkSync(filePath); // Clean up.
        }
    }
    if (message.body.startsWith('!video')) {
        const videoUrl = message.body.split(' ')[1]; // Assuming the URL is the second word
        const videoResponse = await axios.get(videoUrl, { responseType: 'stream' });
        const filePath = `./videos/${Date.now()}.mp4`;
        videoResponse.data.pipe(fs.createWriteStream(filePath));
        videoResponse.data.on('end', () => {
            client.sendMessage(message.from, fs.readFileSync(filePath));
            fs.unlinkSync(filePath); // Clean up.
        });
    }
});

client.initialize();