const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox']
    }
});

client.on('qr', (qr) => {
    console.log('📱 SCAN THIS QR CODE WITH WHATSAPP:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('✅ MY-MD-BOT IS ONLINE!');
});

client.on('message', async (message) => {
    if (message.body === '.ping') {
        await message.reply('🏓 Pong!');
    }
    if (message.body === '.help') {
        await message.reply('🤖 *Commands*\n\n.ping - Check bot\n.help - Show menu');
    }
});

client.initialize();