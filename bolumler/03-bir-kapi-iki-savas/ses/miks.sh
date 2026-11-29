#!/bin/sh
# Bir Kapı, İki Savaş ses miksi: patronun seslendirmesi (0,3 sn gecikmeli) + arka planda kısık özgün beste (önce: python3 bolumler/03-bir-kapi-iki-savas/ses/beste.py bolumler/03-bir-kapi-iki-savas/ses/donum.json) (konuşmada ayrıca kısılır), -14 LUFS.
# Çalıştırma (proje kökünden): sh bolumler/03-bir-kapi-iki-savas/ses/miks.sh
D=bolumler/03-bir-kapi-iki-savas/ses
ffmpeg -loglevel error -y -i $D/seslendirme.wav -i $D/muzik.wav -filter_complex "\
[0:a]aresample=48000,aformat=channel_layouts=stereo,adelay=300|300,apad=whole_dur=44.9,asplit=2[ses][yan];\
[1:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:44.9,asetpts=N/SR/TB,volume=0.22,afade=t=in:d=1.2,afade=t=out:st=42.9:d=2.2[m];\
[m][yan]sidechaincompress=threshold=0.02:ratio=4:attack=80:release=600:makeup=1[md];\
[ses][md]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]" -map "[out]" -ar 48000 -t 44.9 $D/final_miks.wav
