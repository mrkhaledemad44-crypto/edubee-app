# -*- coding: utf-8 -*-
import json, os, subprocess, urllib.parse, urllib.request
OUT='/home/sandbox/emad-app/assets/animal'
os.makedirs(OUT, exist_ok=True)
UA={'User-Agent':'EmadShotorKidsApp/1.0 (https://drive.google.com; mrkhaledemad44@gmail.com) python-urllib'}
QUERIES={
 'lion':['Lion roar','Panthera leo roar'],
 'duck':['Duck quack','Duck call'],
 'fox':['Fox bark','Fox call sound'],
 'camel':['Camel grunt','Camel sound'],
 'horse':['Horse neigh','Horse whinny','Horse snort','Equus caballus'],
 'bear':['Bear growl','Bear sound'],
 'frog':['Frog croak','Frog calling'],
 'elephant':['Elephant trumpet','Elephant call'],
 'cat':['Cat meow','Cat sound'],
 'dog':['Dog bark','Dog barking'],
 'goat':['Goat bleat','Goat call'],
 'zebra':['Zebra bray','Zebra sound'],
 'giraffe':['Giraffe sound'],
 'falcon':['Falcon call','Hawk call'],
}
import time
def api(params):
    time.sleep(6)
    url='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(params)
    req=urllib.request.Request(url, headers=UA)
    return json.load(urllib.request.urlopen(req, timeout=25))
def search(q, limit=8):
    try:
        d=api({'action':'query','format':'json','generator':'search','gsrsearch':f'filetype:audio {q}',
               'gsrnamespace':'6','gsrlimit':str(limit),'prop':'imageinfo','iiprop':'url|mime|size'})
    except Exception as e:
        print('api fail',q,e, flush=True); return []
    pages=(d.get('query') or {}).get('pages') or {}
    out=[]
    for p in pages.values():
        ii=(p.get('imageinfo') or [{}])[0]
        if not str(ii.get('mime','')).startswith('audio'): continue
        out.append((p.get('title'), ii.get('url'), ii.get('size',0)))
    return out
def dur(path):
    try:
        r=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',path],capture_output=True,text=True)
        return float(r.stdout.strip())
    except Exception: return 0
results={}
import time
for animal, qs in QUERIES.items():
    if os.path.exists(os.path.join(OUT,animal+'.mp3')):
        results[animal]='have'; continue
    got=None
    for q in qs:
        for title,url,size in search(q):
            tl=(title or '').lower()
            if any(b in tl for b in ['pronunc','ll-q','mystery','spoken','identity unknown','-eng-','(eng)','speech','word']): continue
            if animal not in tl and not any(k in tl for k in ['roar','meow','bark','neigh','quack','croak','trumpet','bleat','growl','whinny']): continue
            if animal in ('horse','duck','cat','dog','lion','goat','frog','bear','elephant') and animal not in tl: continue
            if not url or (size or 0) > 6_000_000: continue
            ext=os.path.splitext(url.split('?')[0])[1].lower() or '.ogg'
            tmp=f'/tmp/an_{animal}{ext}'
            try:
                req=urllib.request.Request(url, headers=UA)
                with open(tmp,'wb') as f: f.write(urllib.request.urlopen(req, timeout=40).read())
            except Exception:
                continue
            d=dur(tmp)
            if not (0.35 <= d <= 9.0): continue
            dst=os.path.join(OUT, f'{animal}.mp3')
            r=subprocess.run(['ffmpeg','-y','-v','error','-i',tmp,'-ac','1','-ar','22050','-b:a','64k',dst],capture_output=True,text=True)
            if r.returncode==0 and os.path.getsize(dst)>2000:
                got=(title,round(d,2)); break
        if got: break
    results[animal]=got
    print(animal, got, flush=True)
json.dump(results, open('/home/sandbox/emad-app/tools/animals.json','w'), ensure_ascii=False, indent=1)
