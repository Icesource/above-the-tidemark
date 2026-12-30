// Meltwater incision and slope relaxation for the high massif, in grid units.
#include <algorithm>
#include <cmath>
#include <vector>
#include <random>
using std::max;
using std::min;

extern "C" void scour(float* h, float* s, int n, int seed, float intensity) {
    std::mt19937 rng(seed);
    auto rand=[&](){return float(rng() >> 8)/16777216.0f;};
    std::vector<float> work(n*n);
    const int offsets[]={-1,1,-n,n,-n-1,-n+1,n-1,n+1};
    for(int stage=0; stage<4; stage++){
        // Velocity-biased paths carry sediment over changes in slope.
        const int paths=int(n*n*intensity*(.071f+.015f*stage));
        for (int j=0;j<paths;j++){
            float x=rand()*(n-12)+6, y=rand()*(n-12)+6;
            if(h[int(x)+n*int(y)]<0)continue;
            float dx=0,dy=0,speed=0,sediment=0,f=1;
            for(int t=0;t<95;t++){
                int cell=int(x)+n*int(y);
                float* z=h+cell;
                float u=x-int(x), v=y-int(y);
                float a=z[0], b=z[1], c=z[n], d=z[n+1];
                float gx=(1-v)*(a-b)+v*(c-d), gy=(1-u)*(a-c)+u*(b-d);
                float incline=sqrtf(gx*gx+gy*gy);
                if(incline<.003f)break;
                float inv=1.0f/max(.25f,incline);
                dx=.68f*dx+.39f*gx*inv+.031f*(rand()-.5f);
                dy=.68f*dy+.39f*gy*inv+.031f*(rand()-.5f);
                float r=1/sqrtf(dx*dx+dy*dy+.0001f);
                dx*=r;dy*=r;
                float drop=dx*gx+dy*gy;
                float amount=0;
                speed=speed*.85f+.15f*min(3.f,drop);
                float cap=(.21f+speed)*1.62f*f;
                if(drop<.01f || sediment>cap) {
                    amount=min(sediment,.15f*max(.03f,sediment-cap));
                    if(drop<0)amount=min(sediment,-drop+.01f);
                } else {
                    amount=-min(.165f*drop,.17f*(cap-sediment))*(.96f+.08f*rand());
                }
                z[0]+=amount*(1-u)*(1-v)*.51f;z[1]+=amount*u*(1-v)*.51f;
                z[n]+=amount*(1-u)*v*.51f;z[n+1]+=amount*u*v*.51f;
                float* k=z+(u>.5f)+(v>.5f?n:0);
                for (int m=0;m<8;m++)k[offsets[m]]+=amount*(m<4?.079f:.0435f);
                sediment-=amount;
                s[cell]+=fabsf(amount)*1.43f;
                f*=.986f;
                x+=dx;y+=dy;
                if(x<3||x>n-4||y<3||y>n-4||a<-23)break;
            }
        }
        // Scree moves until the exposed slope falls below the repose limit.
        for(int iter=0;iter<3;iter++){
            auto dst=work.data();
            std::fill(work.begin(),work.end(),0);
            for (int i=2*n;i<n*(n-2);i++){
                if(h[i]<-15)continue;
                float limit=(stage==0?1.64f:1.97f);
                float peak=0;int off=0;
                for(int m=0;m<8;m++){
                    int o=offsets[m];
                    float slope=h[i]-h[i+o]-limit*(m<4?1:1.414214f);
                    if(slope>peak){peak=slope;off=o;}
                }
                float slip=.179f*peak;
                dst[i]-=slip;
                dst[i+off]+=slip;
            }
            for(int i=0;i<n*n;i++)h[i]+=dst[i];
        }
    }
}
