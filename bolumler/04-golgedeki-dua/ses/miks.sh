#!/bin/sh
# Gölgedeki Dua ses miksi: patronun seslendirmesi (0,3 sn gecikmeli) + arka planda kısık neşide (konuşmada ayrıca kısılır), -14 LUFS.
# Çalıştırma (proje kökünden): sh bolumler/04-golgedeki-dua/ses/miks.sh
D=bolumler/04-golgedeki-dua/ses
ffmpeg -loglevel error -y -i $D/seslendirme.wav -i $D/muzik.mp3 -filter_complex "\
[0:a]aresample=48000,aformat=channel_layouts=stereo,adelay=300|300,apad=whole_dur=43.6,asplit=2[ses][yan];\
[1:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:43.6,asetpts=N/SR/TB,volume=0.09,afade=t=in:d=1.2,afade=t=out:st=41.4:d=2.2[m];\
[m][yan]sidechaincompress=threshold=0.02:ratio=4:attack=80:release=600:makeup=1[md];\
[ses][md]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]" -map "[out]" -ar 48000 -t 43.6 $D/final_miks.wav
