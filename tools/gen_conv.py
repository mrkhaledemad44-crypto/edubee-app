# -*- coding: utf-8 -*-
import asyncio, os, sys
sys.path.insert(0,'/home/sandbox/emad-app/tools')
from content import CONVERSATIONS
import edge_tts
OUT='/home/sandbox/emad-app/assets/sounds'
jobs=[]
for ci,(title,lines) in enumerate(CONVERSATIONS, start=1):
    for li,(spk,text) in enumerate(lines, start=1):
        jobs.append((f"cv{ci}_{li}.mp3", text, "en-US-AnaNeural" if spk=="k" else "en-US-JennyNeural"))
sem=asyncio.Semaphore(6)
async def one(fn,text,voice):
    p=os.path.join(OUT,fn)
    if os.path.exists(p) and os.path.getsize(p)>1500: return
    for a in range(4):
        try:
            async with sem:
                await edge_tts.Communicate(text,voice).save(p)
            if os.path.getsize(p)>1500: return
        except Exception: await asyncio.sleep(1.5*(a+1))
    print("FAIL",fn)
asyncio.run(asyncio.gather(*[one(*j) for j in jobs]) if False else (lambda: None)())
