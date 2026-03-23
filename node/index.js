import pkg from "whatsapp-web.js";
const { Client, LocalAuth } = pkg;

import qrcode from "qrcode-terminal";
import axios from "axios";

const client = new Client({
  authStrategy: new LocalAuth()
});

// QR Code
client.on("qr", (qr) => {
  console.log("Scan QR Code:");
  qrcode.generate(qr, { small: true });
});

// Ready
client.on("ready", () => {
  console.log("WhatsApp Bot Ready!");
});

// Receive Messages
client.on("message", async (msg) => {
  try {
    // Ignore self + groups
    if (msg.fromMe) return;
    if (msg.from.includes("@g.us")) return;
    if (msg.from === "status@broadcast") return;
    console.log("User:", msg.body);

    // Send to Python API
    const response = await axios.post("http://localhost:8000/chat", {
      message: msg.body,
      sender: msg.from
    });

    const reply = response.data.reply;

    // Typing effect
    const chat = await msg.getChat();
    chat.sendStateTyping();

    setTimeout(() => {
      msg.reply(reply);
    }, 1500);

  } catch (error) {
    console.error("Error:", error.message);
    msg.reply("Error occurred. Try again later.");
  }
});

// Start
client.initialize();