# -*- coding: utf-8 -*-
import sys, os, json
sys.path.insert(0,'/home/sandbox/emad-app/tools')
from content import *
from words import SECTIONS
ROOT='/home/sandbox/emad-app/www'
A=os.path.join(ROOT,'animal'); SD=os.path.join(ROOT,'sounds')
have=set(f[:-4] for f in os.listdir(A) if f.endswith('.mp3'))
haveS=set(f[:-4] for f in os.listdir(SD) if f.endswith('.mp3'))

AR_PIC=['an_lion.png','an_duck.png','fv_apple.png','lt_fox.png','an_camel.png','an_horse.png','an_sheep.png','an_bear.png','fv_corn.png','lt_pomegranate.png','lt_giraffe.png','lt_fish.png','lt_sun.png','lt_falcon.png','an_frog.png','lt_plane.png','lt_envelope.png','lt_eye.png','lt_gazelle.png','an_elephant.png','an_cat.png','an_dog.png','fv_lemon.png','fv_banana.png','an_bee.png','lt_hoopoe.png','lt_flower.png','lt_hand.png']
EN_PIC={'A':'fv_apple.png','B':'obj_ball.png','C':'an_cat.png','D':'an_dog.png','E':'lt_egg.png','F':'lt_fish.png','G':'an_goat.png','H':'obj_hat.png','I':'lt_ink.png','J':'lt_jam.png','K':'lt_kite.png','L':'an_lion.png','M':'lt_moon.png','N':'lt_nose.png','O':'fv_orange.png','P':'lt_pen.png','Q':'lt_queen.png','R':'an_rabbit.png','S':'lt_sun.png','T':'lt_tree.png','U':'lt_umbrella.png','V':'lt_van.png','W':'lt_water.png','X':'lt_box.png','Y':'lt_yellow.png','Z':'lt_zebra.png'}
COUNT_PIC=['fv_apple.png','lt_chick.png','lt_star.png','lt_balloon.png','lt_fish.png','obj_car.png','lt_flower.png','lt_cookie.png','lt_turtle.png','fv_strawberry.png']
STICKER_PIC=['lt_unicorn.png','lt_rocket.png','lt_dolphin.png','lt_rainbow.png','lt_butterfly.png','lt_lolly.png','lt_panda.png','lt_dino.png','lt_trophy.png','lt_balloon.png']
def pic(name):
    return ('pics/'+name) if os.path.exists(os.path.join(ROOT,'pics',name)) else None
ar_an={1:'lion',2:'duck',4:'fox',5:'camel',6:'horse',7:'sheep',8:'bear',11:'giraffe',14:'falcon',15:'frog',19:'gazelle',20:'elephant',21:'cat',22:'dog',25:'bee',26:'hoopoe'}
en_an={'C':'cat','D':'dog','G':'goat','L':'lion','R':'rabbit','Z':'zebra'}
ar=[]
for i,(ch,name,word,emo) in enumerate(ARABIC,1):
    an=ar_an.get(i)
    _p=pic(AR_PIC[i-1]) if i-1<len(AR_PIC) else None
    ar.append(dict(ch=ch,name=name,word=word,emo=emo,l=f"ar_l{i:02d}",w=f"ar_w{i:02d}",an=an if an in have else None,isAn=bool(an),img=_p))
en=[]
for ei,(ch,name,snd,word,emo) in enumerate(ENGLISH,1):
    an=en_an.get(ch)
    _p=pic(EN_PIC.get(ch,'')) if EN_PIC.get(ch) else None
    en.append(dict(ch=ch,name=name,word=word,emo=emo,n=f"en_n{ei:02d}",s=f"en_s{ei:02d}",w=f"en_w{ei:02d}",an=an if an in have else None,isAn=bool(an),img=_p))
conv=[dict(title=t,lines=[dict(s=s,t=x,f=f"cv_{ci:02d}_{li}") for li,(s,x) in enumerate(L,1)]) for ci,(t,L) in enumerate(CONVERSATIONS,1)]
words={}
for key,title,ico,color,items in SECTIONS:
    rows=[]
    for it in items:
        r=dict(en=it[1],ar=it[2],pic=it[3],au=it[4])
        if str(it[3]).startswith('#'): r['hex']=it[3]; r.pop('pic',None)
        if len(it)>5 and it[5] in have: r['snd']=it[5]
        rows.append(r)
    pref={'animals':'an_','fruits':'fv_','veg':'fv_','obj':'obj_','verbs':'act_'}.get(key)
    if pref:
        for r,it in zip(rows,items):
            for ext in ('.png','.jpg'):
                f=pref+it[0]+ext
                if os.path.exists(os.path.join(ROOT,'pics',f)):
                    r['img']='pics/'+f; r.pop('pic',None); break
    words[key]=dict(title=title,ico=ico,color=color,items=rows)
d=dict(countImgs=[x for x in (pic(n) for n in COUNT_PIC) if x],stickerImgs=[x for x in (pic(n) for n in STICKER_PIC) if x],ar=ar,en=en,numAr=NUM_AR,numEn=NUM_EN,digAr=AR_DIGITS,conv=conv,praise=8,gentle=3,words=words,have=sorted(haveS))
open(os.path.join(ROOT,'data.js'),'w').write('var DATA='+json.dumps(d,ensure_ascii=False)+';')
print('animals with sound:',sorted(have))
print('word sections:',{k:len(v['items']) for k,v in words.items()})
print('audio files present:',len(haveS))
