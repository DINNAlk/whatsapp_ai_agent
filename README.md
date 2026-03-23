# WhatsApp AI Auto-Reply Agent (Node.js + Python)

This project is a **WhatsApp AI chatbot** that automatically replies to user messages using OpenAI.

It combines:

*  WhatsApp automation (Node.js)
* AI processing (Python + FastAPI)
* Real-time messaging

---

## Features

* ✅ Auto-reply to WhatsApp messages
* ✅ AI-powered responses using OpenAI
* ✅ User-based conversation memory
* ✅ Typing simulation (human-like behavior)
* ✅ Clean Node + Python architecture

---

## Architecture

```
WhatsApp → Node.js → Python API → OpenAI → Reply → WhatsApp
```

---

## 📁 Project Structure

```
whatsapp-ai/
│
├── node/
│   ├── index.js
│   ├── package.json
│
├── python/
│   ├── main.py
│   ├── requirements.txt
│   ├── .env
│
└── README.md
```

---

## Setup Instructions

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/whatsapp-ai.git
cd whatsapp-ai
```

---

### 2️⃣ Setup Python (AI Backend)

```
cd python
pip install -r requirements.txt
```

Create `.env` file:

```
OPENAI_API_KEY=your_openai_api_key
```

Run server:

```
uvicorn main:app --reload
```

---

### 3️⃣ Setup Node.js (WhatsApp Bot)

```
cd node
npm install
```

Run bot:

```
node index.js
```

---

### 4️⃣ Connect WhatsApp

* Scan QR code using WhatsApp
* Go to **Linked Devices → Link a Device**

---

## Usage

Send a message to your WhatsApp number.

The bot will automatically reply using AI.

---

## ⚠️ Important Notes

* This project uses **unofficial WhatsApp automation**
* Avoid spamming messages to prevent bans
* Use responsibly

---

## Customization

You can modify AI behavior in:

```
python/main.py
```

Example:

```python
"You are a friendly business assistant."
```

---

##  Future Improvements

* Deployment (VPS / Cloud)

---

## ⭐ Support Me !
[![Buy Me a Coffee](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://buymeacoffee.com/dinushapiun)    
