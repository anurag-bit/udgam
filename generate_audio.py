import os
import json
import requests

slides = [
    {
        "id": 0,
        "speech": "Ladies and gentlemen, welcome to UDGAM 2026. Uniting Demonstration and Growth in Artificial Intelligence and Machine Learning. The grand inauguration begins with an immersive experience, setting the stage for a visionary event."
    },
    {
        "id": 1,
        "speech": "To begin our journey, our anchors welcome the gathering, setting the tone with an inspiring quote and introducing the theme of the day."
    },
    {
        "id": 2,
        "speech": "To commence this auspicious occasion, we invite our students for the Saraswati Vandana, a graceful cultural invocation seeking the blessings of the Goddess of Knowledge."
    },
    {
        "id": 3,
        "speech": "We welcome our dignitaries to the dais. Simultaneously, we are excited to announce that the PRISM Exhibition and the Expert Talk by Mr. Dhruv Govil are now kicking off in parallel."
    },
    {
        "id": 4,
        "speech": "We now invite Professor Doctor Harish Kumar G R, Dean of the School of Computer Science and Engineering, to deliver the welcome address and frame the academic context of our society."
    },
    {
        "id": 5,
        "speech": "We are privileged to have two leadership addresses. First, Doctor Avadhesh Kumar, Pro-Vice Chancellor, will deliver the keynote, followed by words of wisdom from our Vice Chancellor, Doctor K. Mallikharjuna Babu."
    },
    {
        "id": 6,
        "speech": "It is our immense honor to invite our Chief Guest, Dr. Anil Kumar Goswami, Former Scientist F and Additional Director at DRDO. He will now share his profound expertise in management, AI, and research."
    },
    {
        "id": 7,
        "speech": "We have reached a pivotal moment—the inauguration of the AIML MedhaSphere. The Faculty Coordinators will present the vision for the society, and the Wing Leads will proudly introduce their respective teams."
    },
    {
        "id": 8,
        "speech": "We now request our Chief Guest to present the society badges and sashes to our dedicated members, marking the formal launch of their responsibilities."
    },
    {
        "id": 9,
        "speech": "Get ready to connect! We are officially launching the MedhaSphere Social Media Handles. Let's also capture this memorable day with a group photograph featuring the faculty, guests, and the student body on stage."
    },
    {
        "id": 10,
        "speech": "We are thrilled to launch the official newsletter. After the student editor's pitch, the Chief Guest will formally release the digital copy, and we will recognize the hard work of our editorial team."
    },
    {
        "id": 11,
        "speech": "Concluding our parallel track, the audience engages in a live Q and A session with our expert speaker, Mr. Dhruv Govil. This will be followed by a felicitation in appreciation of his valuable time and insights."
    },
    {
        "id": 12,
        "speech": "The moment you have been waiting for. The PRISM Exhibition results are in! We will now celebrate our participating teams with the Prize Distribution Ceremony. Congratulations to all the winners!"
    },
    {
        "id": 13,
        "speech": "As we draw this spectacular event to a close, we invite the Associate Dean to deliver the Vote of Thanks. Thank you all for making UDGAM 2026 a grand success. Please join us for a networking lunch at 1:00 PM."
    }
]

API_KEY = "sk_086428defcad134b37c0242bb45e794ec4297e8fd4813c69"
VOICE_ID = "7vgRmxMd9ABJhWphbJgr"
URL = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"

headers = {
    "Accept": "audio/mpeg",
    "Content-Type": "application/json",
    "xi-api-key": API_KEY
}

if not os.path.exists("presentation/assets/audio"):
    os.makedirs("presentation/assets/audio")

for slide in slides:
    print(f"Generating audio for slide {slide['id']}...")
    payload = {
        "text": slide['speech'],
        "model_id": "eleven_multilingual_v2",
        "voice_settings": {
            "stability": 0.5,
            "similarity_boost": 0.75
        }
    }
    
    response = requests.post(URL, json=payload, headers=headers)
    if response.status_code == 200:
        with open(f"presentation/assets/audio/slide_{slide['id']}.mp3", "wb") as f:
            f.write(response.content)
    else:
        print(f"Error for slide {slide['id']}: {response.text}")

print("Done generating audio files!")
