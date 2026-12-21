# -*- coding: utf-8 -*-
import asyncio, os, sys, json
sys.path.insert(0,'/home/sandbox/emad-app/tools')
from content import ARABIC, ENGLISH, NUM_AR, NUM_EN
import edge_tts

OUT='/home/sandbox/emad-app/assets/sounds'
AR='ar-EG-SalmaNeural'
EN='en-US-JennyNeural'

jobs=[]
for i,(ch,name,word,emoji) in enumerate(ARABIC, start=1):
    jobs.append((f"ar_l{i:02d}.mp3", name, AR))
    jobs.append((f"ar_w{i:02d}.mp3", word, AR))
for ch,name,sound,word,emoji in ENGLISH:
    jobs.append((f"en_n_{ch}.mp3", name, EN))
    jobs.append((f"en_s_{ch}.mp3", sound, EN))
    jobs.append((f"en_w_{ch}.mp3", word, EN))
for i,w in enumerate(NUM_AR, start=1):
    jobs.append((f"num_ar_{i}.mp3", w, AR))
for i,w in enumerate(NUM_EN, start=1):
    jobs.append((f"num_en_{i}.mp3", w, EN))

PRAISE = ["برافو يا عماد!","شاطر يا عماد!","ممتاز!","عاش يا بطل!","إيه الجمال ده!","أنت شطور!","صح كده!","كمل كده يا بطل!"]
GENTLE = ["حاول تاني يا عماد.","قربت خالص!","مش مشكلة، جرب كده."]
UI = [("ui_intro","يلا نلعب!"),("ui_allright","عدّيتهم كلهم!"),("ui_letscount","تعالى نعدّ مع بعض"),("ui_letter","الحرف"),("ui_word","الكلمة")]
for i,t in enumerate(PRAISE, start=1):
    jobs.append((f"praise_{i}.mp3", t, AR))
for i,t in enumerate(GENTLE, start=1):
    jobs.append((f"gentle_{i}.mp3", t, AR))
for n,t in UI:
    jobs.append((f"{n}.mp3", t, AR))

sem = asyncio.Semaphore(6)
async def one(fn, text, voice):
    path=os.path.join(OUT,fn)
    if os.path.exists(path) and os.path.getsize(path)>1500:
        return
    for attempt in range(4):
        try:
            async with sem:
                c = edge_tts.Communicate(text, voice)
                await c.save(path)
            if os.path.getsize(path)>1500:
                return
        except Exception as e:
            await asyncio.sleep(1.5*(attempt+1))
    print("FAILED", fn, text, flush=True)

async def main():
    await asyncio.gather(*[one(f,t,v) for f,t,v in jobs])
asyncio.run(main())
print("total", len(jobs), "files", len(os.listdir(OUT)))
