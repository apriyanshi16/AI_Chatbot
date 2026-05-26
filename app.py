
from flask import Flask, render_template, request, jsonify
from openai import OpenAI
import os

app = Flask(__name__)

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENAI_API_KEY")
)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():

    try:

        data = request.get_json()

        user_message = data["message"]

        completion = client.chat.completions.create(
            model="openai/gpt-3.5-turbo",
            messages=[
                {
                    "role":"user",
                    "content":user_message
                }
            ]
        )

        reply = completion.choices[0].message.content

        return jsonify({
            "reply":reply
        })

    except Exception as e:

        return jsonify({
            "reply":str(e)
        })

if __name__ == "__main__":
    app.run(debug=True)