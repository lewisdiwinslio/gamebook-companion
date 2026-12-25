#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
int N,E; double sx[400],sy[400]; int gx[400],gy[400],bx[400],by[400],fix[400]; int ea[800],eb[800];
double LAM,STEP; int W,H;
static inline long ccw(int ax,int ay,int bx_,int by_,int cx,int cy){ return (long)(cy-ay)*(bx_-ax)-(long)(by_-ay)*(cx-ax); }
double cost(int *X,int *Y){
  double n=0;
  for(int i=0;i<E;i++){ int a=ea[i],b=eb[i];
    for(int j=i+1;j<E;j++){ int c=ea[j],d=eb[j]; if(a==c||a==d||b==c||b==d) continue;
      long d1=ccw(X[a],Y[a],X[c],Y[c],X[d],Y[d]), d2=ccw(X[b],Y[b],X[c],Y[c],X[d],Y[d]);
      if(!((d1<0&&d2>0)||(d1>0&&d2<0))) continue;
      long d3=ccw(X[a],Y[a],X[b],Y[b],X[c],Y[c]), d4=ccw(X[a],Y[a],X[b],Y[b],X[d],Y[d]);
      if((d3<0&&d4>0)||(d3>0&&d4<0)) n+=200; }
    double dx=X[b]-X[a],dy=Y[b]-Y[a],l2=dx*dx+dy*dy; if(l2<1)l2=1;
    for(int k=0;k<N;k++){ if(k==a||k==b) continue; double u=((X[k]-X[a])*dx+(Y[k]-Y[a])*dy)/l2; if(u<0)u=0; if(u>1)u=1;
      double ex=X[a]+u*dx-X[k], ey=Y[a]+u*dy-Y[k], dd=sqrt(ex*ex+ey*ey); if(dd<1.0) n+=10*(1.0-dd)+ (dd<0.01?10:0); }
    double L=sqrt(dx*dx+dy*dy); n+=0.15*L; if(L>4) n+=0.03*(L-4)*(L-4); }
  for(int k=0;k<N;k++){ double ex=X[k]*STEP-sx[k], ey=Y[k]*STEP-sy[k]; n+=LAM*(ex*ex+ey*ey); }
  for(int k=0;k<N;k++) for(int m=k+1;m<N;m++){ int dx=X[k]-X[m],dy=Y[k]-Y[m]; if(dx*dx+dy*dy<2) n+=3; }
  return n; }
int main(int argc,char**argv){
  FILE*f=fopen(argv[1],"r"); LAM=atof(argv[2]); STEP=atof(argv[3]); long IT=atol(argv[4]); srand(atoi(argv[5]));
  fscanf(f,"%d %d",&N,&E); for(int i=0;i<N;i++){ double tx,ty; fscanf(f,"%lf %lf %d %lf %lf",&sx[i],&sy[i],&fix[i],&tx,&ty); gx[i]=lround(tx/STEP); gy[i]=lround(ty/STEP); }
  for(int i=0;i<E;i++) fscanf(f,"%d %d",&ea[i],&eb[i]);
  int x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; for(int i=0;i<N;i++){ if(gx[i]<x0)x0=gx[i]; if(gy[i]<y0)y0=gy[i]; if(gx[i]>x1)x1=gx[i]; if(gy[i]>y1)y1=gy[i]; }
  double cur=cost(gx,gy),best=cur; memcpy(bx,gx,sizeof gx); memcpy(by,gy,sizeof gy);
  for(long it=0;it<IT;it++){ int k=rand()%N; if(fix[k]) continue; int ox=gx[k],oy=gy[k];
    gx[k]+=rand()%5-2; gy[k]+=rand()%5-2; if(gx[k]<x0-2)gx[k]=x0-2; if(gx[k]>x1+2)gx[k]=x1+2; if(gy[k]<y0-2)gy[k]=y0-2; if(gy[k]>y1+2)gy[k]=y1+2;
    int clash=0; for(int m=0;m<N;m++) if(m!=k&&gx[m]==gx[k]&&gy[m]==gy[k]) clash=1; if(clash){gx[k]=ox;gy[k]=oy;continue;}
    double c=cost(gx,gy), T=2.0*(1.0-(double)it/IT); if(T<0.01)T=0.01;
    if(c<=cur || (double)rand()/RAND_MAX<exp((cur-c)/T)) cur=c; else {gx[k]=ox;gy[k]=oy;}
    if(cur<best){best=cur;memcpy(bx,gx,sizeof gx);memcpy(by,gy,sizeof gy);} }
  printf("%f\n",best); int nx=0;
  for(int i=0;i<E;i++) for(int j=i+1;j<E;j++){ int a=ea[i],b=eb[i],c=ea[j],d=eb[j]; if(a==c||a==d||b==c||b==d) continue;
    long d1=ccw(bx[a],by[a],bx[c],by[c],bx[d],by[d]), d2=ccw(bx[b],by[b],bx[c],by[c],bx[d],by[d]), d3=ccw(bx[a],by[a],bx[b],by[b],bx[c],by[c]), d4=ccw(bx[a],by[a],bx[b],by[b],bx[d],by[d]);
    if(((d1<0&&d2>0)||(d1>0&&d2<0))&&((d3<0&&d4>0)||(d3>0&&d4<0))){ nx++; fprintf(stderr,"X %d %d %d %d\n",a,b,c,d);} }
  printf("%d\n",nx); for(int i=0;i<N;i++) printf("%g %g\n",bx[i]*STEP,by[i]*STEP); }
