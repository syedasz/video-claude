import soundfile as sf,numpy as np,json,sys
x,_=sf.read('suara16.wav');N=int(sys.argv[1]);h=16000/30
e=np.array([np.sqrt((x[int(i*h):int(i*h)+533]**2).mean()) if int(i*h)<len(x) else 0 for i in range(N)])
e=np.convolve(e,[.25,.5,.25],'same');json.dump([round(float(v),3) for v in np.clip(e/np.percentile(e,97),0,1)],open(sys.argv[2],'w'))
