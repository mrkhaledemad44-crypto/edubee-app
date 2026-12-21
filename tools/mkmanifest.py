# -*- coding: utf-8 -*-
import sys,json
sys.path.insert(0,'tools')
from content import *
EN_NAME=dict(zip("ABCDEFGHIJKLMNOPQRSTUVWXYZ","ay|bee|see|dee|ee|eff|jee|aitch|eye|jay|kay|el|em|en|oh|pee|queue|ar|ess|tee|you|vee|double you|ex|why|zee".split("|")))
EN_SND=dict(zip("ABCDEFGHIJKLMNOPQRSTUVWXYZ","aah|buh|kuh|duh|eh|fff|guh|huh|ih|juh|kuh|lll|mmm|nnn|aw|puh|kwuh|rrr|sss|tuh|uh|vvv|wuh|ks|yuh|zzz".split("|")))
m=[]
def add(f,voice,text,note): m.append(dict(file=f,voice=voice,text=text,style=note))
AR="Orus"; EN="Achird"
sa="Speak clear Egyptian Arabic with full diacritics pronounced, warm and slow, for a 3 year old child."
se="Speak clearly and slowly, friendly teacher voice for a 3 year old child."
for i,(ch,name,word,emo) in enumerate(ARABIC,1):
    add(f"ar_l{i:02d}",AR,name,sa+" Say only the letter name."); add(f"ar_w{i:02d}",AR,word,sa+" Say only the word.")
for ch,name,s,word,emo in ENGLISH:
    add(f"en_n_{ch}",EN,EN_NAME[ch],se+f" Say the letter name {ch} like in the alphabet song, nothing else.")
    add(f"en_s_{ch}",EN,EN_SND[ch],se+f" Say only the short phonics sound of the letter {ch}, not its name.")
    add(f"en_w_{ch}",EN,word,se)
for i,w in enumerate(NUM_AR,1): add(f"num_ar_{i}",AR,w,sa)
for i,w in enumerate(NUM_EN,1): add(f"num_en_{i}",EN,w,se+" Say the number clearly.")
for i,t in enumerate(["برافو يا عماد!","شاطر يا عماد!","ممتاز!","عاش يا بطل!","إيه الجمال ده!","أنت شطور!","صح كده!","كمل كده يا بطل!"],1): add(f"praise_{i}",AR,t,sa+" Cheerful and proud.")
for i,t in enumerate(["حاول تاني يا عماد.","قربت خالص!","مش مشكلة، جرب كده."],1): add(f"gentle_{i}",AR,t,sa+" Gentle and encouraging.")
for n,t in [("ui_intro","يلا نلعب!"),("ui_allright","عدّيتهم كلهم!"),("ui_letscount","تعالى نعدّ مع بعض")]: add(n,AR,t,sa)
for ci,(t,L) in enumerate(CONVERSATIONS,1):
    for li,(s,x) in enumerate(L,1): add(f"cv{ci}_{li}",EN,x,se+(" Playful child voice." if s=="k" else " Warm mother voice."))
json.dump(m,open('/tmp/manifest.json','w'),ensure_ascii=False,indent=0)
print(len(m))
