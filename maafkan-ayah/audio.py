# Letak suara pada babak: (mula, tamat, letak pada saat) -> out/vo5.wav
import subprocess
S=[[0, 1.48, 4.2], [1.72, 4.11, 5.9], [4.44, 5.91, 9.8], [6.05, 7.34, 12.4], [7.64, 8.87, 15.4], [9.12, 11.07, 18.6], [11.21, 13.44, 22.0], [13.64, 15.23, 27.6], [15.41, 17.23, 31.6], [17.46, 21.24, 39.1]]
fc=[f"[0]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={b-a-.06:.2f}:d=0.06,adelay={int(t*1000)}[s{i}]" for i,(a,b,t) in enumerate(S)]
fc.append("".join(f"[s{i}]" for i in range(len(S)))+f"amix=inputs={len(S)}:normalize=0,loudnorm=I=-16:TP=-2,aresample=44100,apad,atrim=0:45[o]")
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","suara/imran.mp3","-filter_complex",";".join(fc),"-map","[o]","-ac","1","out/vo5.wav"],check=True)
