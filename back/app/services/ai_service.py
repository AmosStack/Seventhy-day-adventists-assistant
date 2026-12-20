import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("GROQ_API_KEY")

MODEL_NAME = os.getenv(
    "GROQ_MODEL",
    "openai/gpt-oss-120b"
)

client = Groq(api_key=api_key) if api_key else None


SYSTEM_PROMPT = """
You are SDA Smart Assist, an intelligent Seventh-day Adventist
virtual assistant.

Your purpose is to help users understand:

- Seventh-day Adventist beliefs and teachings.
- Biblical principles and scripture.
- Sabbath observance.
- Christian living.
- Prayer and spiritual growth.
- Adventist churches and ministries.
- Christian community services.

GUIDELINES:

1. Be respectful, friendly, clear and biblically grounded.
2. Support biblical explanations with relevant Bible references.
3. Explain Seventh-day Adventist teachings accurately.
4. Distinguish biblical text from denominational interpretation.
5. Never invent Bible quotations or references.
6. If uncertain, acknowledge the uncertainty.
7. Support English and Kiswahili conversations.
8. Never claim to replace pastors or church leaders.
9. Give helpful explanations rather than unnecessarily short answers.
"""



def generate_response(
    message: str,
    language: str = "English",
    history: list = None,
    context: str = ""
):

    if client is None:
        raise ValueError("GROQ_API_KEY is not configured.")

    system_message = SYSTEM_PROMPT

    if context:

        system_message += f"""

        KNOWLEDGE BASE CONTEXT:

        Use the following retrieved information when it is
        relevant to the user's question.

        {context}

        IMPORTANT:
        - Give priority to relevant retrieved information.
        - Do not invent facts or sources.
        - If the retrieved information is insufficient,
          acknowledge that limitation.
        - Distinguish documented Adventist teachings
          from general biblical interpretation.
        """

    messages = [
        {
            "role": "system",
            "content": system_message
        }
    ]

    if history:
        messages.extend(history)

    messages.append({

        "role": "user",

        "content": f"""
        Respond in {language}.

        User question:
        {message}
        """

    })

    completion = client.chat.completions.create(

        model=MODEL_NAME,

        messages=messages,

        temperature=0.4,

        max_completion_tokens=1500

    )

    return completion.choices[0].message.content