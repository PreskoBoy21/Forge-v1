set -e
D=$1; SFX=$2; cd $D
END=$(python3 -c "import json;print(json.load(open('food.json'))['end'])"); ENDAT=$(python3 -c "import json;print(json.load(open('food.json'))['endAt'])")
E=../../../engine
rm -rf frames; python3 $E/v2/render.py $E/v2/food.html food.json video $END
python3 $E/music.py vo.mp3 mix.mp3 116 >/dev/null
python3 $E/v2/sfx.py sfx.wav $END "$SFX"
python3 $E/v2/logo_sfx.py logo.wav
ffmpeg -v error -y -i mix.mp3 -i sfx.wav -i logo.wav -filter_complex "[0]apad[a];[1]volume=0.45[s];[2]atrim=0:1.25,afade=t=out:st=0.9:d=0.35,volume=0.7,adelay=$(python3 -c "print(int($ENDAT*1000))")[l];[a][s][l]amix=inputs=3:duration=first:normalize=0,atrim=0:$END,loudnorm=I=-14:TP=-1.5[o]" -map "[o]" -ar 44100 audio.wav
ffmpeg -v error -y -framerate 30 -i frames/%04d.jpg -i audio.wav -c:v libx264 -preset veryfast -pix_fmt yuv420p -crf 19 -c:a aac -b:a 160k -t $END -movflags +faststart r.mp4
ffprobe -v error -show_entries format=duration,size -of csv=p=0 r.mp4
