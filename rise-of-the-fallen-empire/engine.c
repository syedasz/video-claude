// Enjin komposit: kanvas RGB float (HDR), 1080x1920
#include <math.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#define MIN(a,b) ((a)<(b)?(a):(b))
#define MAX(a,b) ((a)>(b)?(a):(b))
static inline float cl(float x){return x<0?0:x>1?1:x;}
static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a));return x*x*(3-2*x);}
static inline float h2(int x,int y){uint32_t h=(uint32_t)x*374761393u+(uint32_t)y*668265263u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777216.f;}
static inline float vn(float x,float y){float fx=floorf(x),fy=floorf(y);int i=(int)fx,j=(int)fy;x-=fx;y-=fy;x=x*x*x*(x*(x*6-15)+10);y=y*y*y*(y*(y*6-15)+10);
 float a=h2(i,j),b=h2(i+1,j),c=h2(i,j+1),d=h2(i+1,j+1);return a+(b-a)*x+(c-a)*y+(a-b-c+d)*x*y;}
static float fbm(float x,float y,int o){float s=0,a=.5f;for(int i=0;i<o;i++){s+=a*vn(x,y);float t=x*1.62f+y*1.18f+17.3f;y=y*1.62f-x*1.18f+9.1f;x=t;a*=.5f;}return s;}
static void up(const float*q,int w,int h,int n,int W,int x0,float y,float*o){ // satu baris bilinear
 float fy=y;int j=(int)floorf(fy);fy-=j;int j1=MIN(MAX(j+1,0),h-1);j=MIN(MAX(j,0),h-1);const float*A=q+(size_t)j*w*n,*B=q+(size_t)j1*w*n;float sx=(float)w/W;
 for(int x=0;x<W;x++){float f=(x+.5f)*sx-.5f;int i=(int)floorf(f);f-=i;int i1=MIN(MAX(i+1,0),w-1);i=MIN(MAX(i,0),w-1);
  for(int k=0;k<n;k++){float a=A[i*n+k]+(A[i1*n+k]-A[i*n+k])*f,b=B[i*n+k]+(B[i1*n+k]-B[i*n+k])*f;o[x*n+k]=a+(b-a)*fy;}}}
// p: top3 mid3 hor3 sun3 dark3 | hy sx sy ssize cover scale t seed lightgain cloudalpha
void sky(float*c,int W,int H,const float*p){int w=W/3,h=H/3;float*q=malloc(sizeof(float)*w*h*3);
 float hy=p[15],sx=p[16],sy=p[17],sz=p[18],cov=p[19],sc=p[20],t=p[21],sd=p[22],lg=p[23],ca=p[24];
 for(int j=0;j<h;j++)for(int i=0;i<w;i++){float X=i*3+1.5f,Y=j*3+1.5f;float e=(hy-Y)/H;float g=ss(0,.75f,e);float col[3];float d=hypotf(X-sx,(Y-sy)*1.12f)/W;
  float gl=expf(-d*d*7)*.75f+expf(-d*3.2f)*.4f;float disc=1-ss(sz*.97f,sz*1.03f,d);
  for(int k=0;k<3;k++){float lo=p[6+k]+(p[3+k]-p[6+k])*ss(0,.3f,e);col[k]=lo+(p[k]-lo)*g+p[9+k]*(gl+disc*1.6f);}
  float ee=fabsf(e)+.10f;float u=(X-W*.5f)/W/ee*.55f*sc+sd,v=(.62f/ee)*sc+t+sd;
  float wx=fbm(u*1.1f+3,v*1.1f,3),wy=fbm(u*1.1f+9,v*1.1f+5,3);
  float n=fbm(u*1.6f+wx*1.15f,v*1.6f+wy*1.15f,5);
  float dx=(sx-X)/W,dy=(sy-Y)/W,dl=sqrtf(dx*dx+dy*dy)+.05f;
  float n2=fbm((u+dx/dl*.16f)*1.6f+wx*1.15f,(v+dy/dl*.16f)*1.6f+wy*1.15f,4);
  float de=ss(1-cov-.16f,1-cov+.2f,n)*ca*ss(-.02f,.07f,e);float li=cl((n-n2)*3.2f+.12f);float near=expf(-d*2.0f);
  float body=.45f+n*1.1f;
  for(int k=0;k<3;k++){float cc=p[12+k]*body+p[9+k]*lg*(li*(.35f+1.9f*near)+near*.22f);q[(j*w+i)*3+k]=col[k]+(cc-col[k])*de*.93f;}}
 for(int y=0;y<H;y++)up(q,w,h,3,W,0,(y+.5f)/3-.5f,c+(size_t)y*W*3);free(q);}
// lapisan siluet: m = topeng A8; tepi menyala menghadap cahaya
void layer(float*c,int W,int H,const uint8_t*m,int bx0,int by0,int bx1,int by1,const float*p){
 // p: c0 3, c1 3, y0,y1, rim3, lx,ly, rw, alpha, tex, texscale
 float y0=p[6],y1=p[7],lx=p[11],ly=p[12],rw=p[13],al=p[14],tx=p[15],ts=p[16];
 bx0=MAX(bx0,0);by0=MAX(by0,0);bx1=MIN(bx1,W);by1=MIN(by1,H);
 for(int y=by0;y<by1;y++){float g=cl((y-y0)/(y1-y0+1e-3f));float*o=c+((size_t)y*W+bx0)*3;for(int x=bx0;x<bx1;x++,o+=3){int a8=m[y*W+x];if(!a8)continue;float a=a8/255.f*al;
  float r=0;if(rw>0){float dx=lx-x,dy=ly-y,d=rw/(sqrtf(dx*dx+dy*dy)+1);for(int k=1;k<=3;k++){int xx=x+(int)(dx*d*k*.5f),yy=y+(int)(dy*d*k*.5f);float b=(xx<0||yy<0||xx>=W||yy>=H)?1:m[yy*W+xx]/255.f;r+=(1-b)*(k==1?.6f:k==2?.28f:.14f);}}
  float n=1;if(tx>0)n=1+tx*(vn(x*ts,y*ts)+.6f*vn(x*ts*2.7f,y*ts*2.7f)-.8f)*1.6f;
  for(int k=0;k<3;k++){float v=(p[k]+(p[3+k]-p[k])*g)*n+p[8+k]*r*(.55f+.45f*n);o[k]+=(v-o[k])*a;}}}}
void addmask(float*c,int W,int H,const uint8_t*m,const float*col){for(size_t i=0;i<(size_t)W*H;i++)if(m[i]){float a=m[i]/255.f;for(int k=0;k<3;k++)c[i*3+k]+=a*col[k];}}
// kabus: col3 dens yc yh sx sy t seed hard
void fog(float*c,int W,int H,const float*p){int w=W/4,h=H/4;float*q=malloc(sizeof(float)*w*h);float*o=malloc(sizeof(float)*W);
 for(int j=0;j<h;j++){float Y=j*4+2;float d=(Y-p[4])/p[5];float e=d<0?expf(-d*d*2.2f):expf(-d*d*.5f);for(int i=0;i<w;i++){float X=i*4+2;if(e<.01f){q[j*w+i]=0;continue;}
  float a=fbm(X*p[6]+p[8]+p[9],Y*p[7]+p[9]*1.15f,3);float n=fbm(X*p[6]*1.3f+p[8]*1.6f+a*1.4f,Y*p[7]*1.3f+a*1.2f-p[8]*.3f,4);q[j*w+i]=cl(p[3]*e*(ss(.25f,.75f,n)*p[10]+(1-p[10])));}}
 for(int y=0;y<H;y++){float d=(y-p[4])/p[5];if(d<-1.6f||d>3.2f)continue;up(q,w,h,1,W,0,(y+.5f)/4-.5f,o);float*z=c+(size_t)y*W*3;for(int x=0;x<W;x++)for(int k=0;k<3;k++)z[x*3+k]+=(p[k]-z[x*3+k])*o[x];}
 free(q);free(o);}
// zarah: x y dx dy r R G B (tambah cahaya)
void sparks(float*c,int W,int H,const float*q,int n){for(int i=0;i<n;i++,q+=8){float x=q[0],y=q[1],dx=q[2],dy=q[3],r=q[4];if(r<=0||(q[5]+q[6]+q[7])<=.003f)continue;float R=r*2.6f+1;
  int x0=MAX(0,(int)(MIN(x,x+dx)-R)),x1=MIN(W-1,(int)(MAX(x,x+dx)+R)),y0=MAX(0,(int)(MIN(y,y+dy)-R)),y1=MIN(H-1,(int)(MAX(y,y+dy)+R));float L=dx*dx+dy*dy+1e-4f;
  for(int j=y0;j<=y1;j++)for(int k=x0;k<=x1;k++){float px=k-x,py=j-y,u=cl((px*dx+py*dy)/L);px-=u*dx;py-=u*dy;float d=(px*px+py*py)/(r*r);if(d>6.5f)continue;float a=expf(-d)*(1-u*.85f);float*o=c+((size_t)j*W+k)*3;o[0]+=a*q[5];o[1]+=a*q[6];o[2]+=a*q[7];}}}
// kepulan debu/asap: x y r R G B a seed
void puffs(float*c,int W,int H,const float*q,int n){int w=W/4,h=H/4;float*b=calloc((size_t)w*h*4,4);float*o=malloc(sizeof(float)*W*4);int my0=h,my1=0;
 for(int i=0;i<n;i++,q+=8){float x=q[0]/4,y=q[1]/4,r=q[2]/4;if(r<=.3f||q[6]<=.003f)continue;int x0=MAX(0,(int)(x-r)),x1=MIN(w-1,(int)(x+r)),y0=MAX(0,(int)(y-r)),y1=MIN(h-1,(int)(y+r));if(y0<=y1){my0=MIN(my0,y0);my1=MAX(my1,y1);}
  for(int j=y0;j<=y1;j++)for(int k=x0;k<=x1;k++){float px=(k-x)/r,py=(j-y)/r,d=px*px+py*py;if(d>=1)continue;float nn=fbm(px*2.2f+q[7],py*2.2f+q[7]*1.3f,3);float a=q[6]*(1-d)*(1-d)*ss(.18f,.72f,nn+.25f*(1-d));float li=.7f+.75f*nn-.35f*py;float*z=b+((size_t)j*w+k)*4;for(int m=0;m<3;m++)z[m]=z[m]*(1-a)+q[3+m]*li*a;z[3]=z[3]*(1-a)+a;}}
 for(int y=MAX(0,my0*4-4);y<MIN(H,my1*4+8);y++){up(b,w,h,4,W,0,(y+.5f)/4-.5f,o);float*z=c+(size_t)y*W*3;for(int x=0;x<W;x++)for(int m=0;m<3;m++)z[x*3+m]=z[x*3+m]*(1-o[x*4+3])+o[x*4+m];}
 free(b);free(o);}
// plat gambar RGB8 dengan zum
void plate(float*c,int W,int H,const uint8_t*s,int sw,int sh,float cx,float cy,float z,float ox,float oy,const float*g){for(int y=0;y<H;y++){float v=(y-oy)/z+cy;for(int x=0;x<W;x++){float u=(x-ox)/z+cx;int i=(int)floorf(u),j=(int)floorf(v);float fx=u-i,fy=v-j;i=MIN(MAX(i,0),sw-2);j=MIN(MAX(j,0),sh-2);const uint8_t*p=s+((size_t)j*sw+i)*3;float*o=c+((size_t)y*W+x)*3;
  for(int k=0;k<3;k++){float a=p[k]+(p[k+3]-p[k])*fx,b=p[k+sw*3]+(p[k+sw*3+3]-p[k+sw*3])*fx;a=(a+(b-a)*fy)/255.f;o[k]=a*a*g[k]*1.25f+a*.12f*g[k];}}}}
static void box(float*a,float*t,int w,int h,int r){for(int pass=0;pass<2;pass++){
 for(int j=0;j<h;j++)for(int k=0;k<3;k++){float s=0;for(int i=-r;i<=r;i++)s+=a[(j*w+MIN(MAX(i,0),w-1))*3+k];for(int i=0;i<w;i++){t[(j*w+i)*3+k]=s/(2*r+1);s+=a[(j*w+MIN(i+r+1,w-1))*3+k]-a[(j*w+MAX(i-r,0))*3+k];}}
 float*S=calloc(w*3,4);for(int i=-r;i<=r;i++)for(int x=0;x<w*3;x++)S[x]+=t[MIN(MAX(i,0),h-1)*w*3+x];
 for(int j=0;j<h;j++){float*u=t+MIN(j+r+1,h-1)*w*3,*v=t+MAX(j-r,0)*w*3;for(int x=0;x<w*3;x++){a[j*w*3+x]=S[x]/(2*r+1);S[x]+=u[x]-v[x];}}free(S);}}
// akhir: p: bloom rays lx ly expo zoom dx dy rot ca vig grain frame sat flashR G B
void snap(const float*c,int W,int H,float*q){int w=W/4,h=H/4;for(int j=0;j<h;j++)for(int i=0;i<w;i++){float s[3]={0,0,0};for(int y=0;y<4;y++)for(int x=0;x<4;x++)for(int k=0;k<3;k++)s[k]+=c[((size_t)(j*4+y)*W+i*4+x)*3+k];float l=MAX(s[0],MAX(s[1],s[2]))/16,g=MAX(0,l-.55f)/(l+1e-4f);for(int k=0;k<3;k++)q[(j*w+i)*3+k]=MIN(s[k]/16*g,3);}}
void post(float*c,int W,int H,const float*p,const float*rs,uint8_t*out){int w=W/4,h=H/4;size_t N=(size_t)w*h*3;float*q=malloc(N*4),*b1=malloc(N*4),*b2=malloc(N*4),*t=malloc(N*4),*r=malloc(N*4);
 for(int j=0;j<h;j++)for(int i=0;i<w;i++)for(int k=0;k<3;k++){float s=0;for(int y=0;y<4;y++)for(int x=0;x<4;x++)s+=c[((size_t)(j*4+y)*W+i*4+x)*3+k];q[(j*w+i)*3+k]=s/16;}
 for(size_t i=0;i<(size_t)w*h;i++){float l=MAX(q[i*3],MAX(q[i*3+1],q[i*3+2]));float g=MAX(0,l-.55f)/(l+1e-4f);for(int k=0;k<3;k++)b1[i*3+k]=MIN(q[i*3+k]*g,6);}
 if(p[1]>0){float lx=p[2]/4,ly=p[3]/4;float*a=b1,*z=r;float*tmp=malloc(N*4);float len=.55f;memcpy(tmp,rs,N*4);a=tmp;
  for(int ps=0;ps<3;ps++){for(int j=0;j<h;j++)for(int i=0;i<w;i++){float X=i,Y=j,dx=(lx-i)*len/6,dy=(ly-j)*len/6;float s0=0,s1=0,s2=0;for(int k=0;k<6;k++){int xx=MIN(MAX((int)(X+.5f),0),w-1),yy=MIN(MAX((int)(Y+.5f),0),h-1);const float*v=a+(yy*w+xx)*3;s0+=v[0];s1+=v[1];s2+=v[2];X+=dx;Y+=dy;}float*o=z+(j*w+i)*3;o[0]=s0/6;o[1]=s1/6;o[2]=s2/6;}
   float*sw=a;a=z;z=sw;len/=6;}
  if(a!=r)memcpy(r,a,N*4);free(tmp==r?NULL:tmp);}else memset(r,0,N*4);
 memcpy(b2,b1,N*4);box(b1,t,w,h,3);box(b2,t,w,h,22);
 for(size_t i=0;i<N;i++)b1[i]=p[0]*(b1[i]*.55f+b2[i]*.6f)+p[1]*r[i];
 float*o=malloc(sizeof(float)*W*3);float co=cosf(p[8])/p[5],si=sinf(p[8])/p[5];uint32_t fr=(uint32_t)p[12];
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){float X=x-W*.5f,Y=y-H*.5f;float d2=(X*X+Y*Y)/((float)W*W);float v[3];
  for(int k=0;k<3;k++){float ca=1+(k-1)*p[9]*d2;float u=(X*co-Y*si)*ca+W*.5f+p[6],w2=(X*si+Y*co)*ca+H*.5f+p[7];u=MIN(MAX(u,0),W-1.01f);w2=MIN(MAX(w2,0),H-1.01f);int i=(int)u,j=(int)w2;float fx=u-i,fy=w2-j;const float*s=c+((size_t)j*W+i)*3+k;float a=s[0]+(s[3]-s[0])*fx,b=s[W*3]+(s[W*3+3]-s[W*3])*fx;a+=(b-a)*fy;
   float bu=MAX(u*.25f-.375f,0),bv=MAX(w2*.25f-.375f,0);int bi=MIN((int)bu,w-2),bj=MIN((int)bv,h-2);bu-=bi;bv-=bj;const float*z=b1+((size_t)bj*w+bi)*3+k;float e=z[0]+(z[3]-z[0])*bu,f=z[w*3]+(z[w*3+3]-z[w*3])*bu;v[k]=(a+e+(f-e)*bv)*p[4]+p[14+k];}
  float vg=1-p[10]*ss(.25f,1.05f,d2);uint32_t s=(uint32_t)(x+y*W)*2654435761u+fr*1597334677u;s^=s>>15;s*=2246822519u;s^=s>>13;float gr=((s&0xffff)+(s>>16))/65535.f-1;
  float l=(v[0]*.3f+v[1]*.55f+v[2]*.15f);
  for(int k=0;k<3;k++){float a=(l+(v[k]-l)*p[13])*vg;a=MAX(a,0);a=(a*(2.51f*a+.03f))/(a*(2.43f*a+.59f)+.14f);a=powf(cl(a),1/1.55f);a+=gr*p[11]*(1-.6f*a);out[((size_t)y*W+x)*3+k]=(uint8_t)(cl(a)*255+.5f);}}
 free(q);free(b1);free(b2);free(t);free(r);free(o);}
