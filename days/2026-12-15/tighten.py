import subprocess,re,sys,json
d=sys.argv[1];keep=0.25;tempo=1.1
out=subprocess.run(['ffmpeg','-i',f'{d}/vo_raw.mp3','-af','silencedetect=noise=-38dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([0-9.]+)',out)];en=[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',out)]
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{d}/vo_raw.mp3'],capture_output=True,text=True).stdout)
# keep pieces: cut middle of each silence
pieces=[];cur=0;cuts=[]
for s,e in zip(st,en):
  if e-s>keep: a=s+keep/2;b=e-keep/2;pieces.append((cur,a));cuts.append((a,b));cur=b
pieces.append((cur,dur))
f=''.join(f'[0]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS[p{i}];' for i,(a,b) in enumerate(pieces))
f+=''.join(f'[p{i}]' for i in range(len(pieces)))+f'concat=n={len(pieces)}:v=0:a=1,atempo={tempo}[o]'
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{d}/vo_raw.mp3','-filter_complex',f,'-map','[o]',f'{d}/vo.mp3'],check=True)
def m(t): return round((t-sum(min(b,t)-a for a,b in cuts if t>a))/tempo,2)
segs=[0.0]+en
print(json.dumps({'segs':[m(x) for x in segs],'dur':m(dur)}))
if len(sys.argv)>2:
  ws=[float(x) for x in sys.argv[2].split(',')]
  print(json.dumps({'words':[m(x) for x in ws]}))
