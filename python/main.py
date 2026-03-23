import os

from dotenv import load_dotenv
from fastapi import FastAPI
from openai import OpenAI
from pydantic import BaseModel

load_dotenv()

app = FastAPI()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

memory = {}

class ChatRequest(BaseModel):
    message : str
    sender : str

@app.post("/chat")
async def chat(req : ChatRequest):
    try:
        user_id = req.sender
        user_message = req.message

        history = memory.get(user_id, [])

        history.append({"role": "user", "content": user_message})

        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {
                    "role": "system",
                    "content": "You are Cuziee AI, a friendly, helpful WhatsApp assistant for customers."
                },
                *history
            ]
        )

        reply = response.choices[0].message.content

        history.append({"role" : "assistant", "content": reply})

        memory[user_id] = history[-10:]

        return {"reply" : reply}
    except Exception as e:
        print("Error: ", e)
        return {"reply": "Sorry, something went wrong."}
