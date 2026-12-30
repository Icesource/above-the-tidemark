// Ray-march billows above the valley once, then store transmittance and the
// scattering integrals for both suns. Equirectangular from horizon to zenith.
#include <algorithm>
#include <atomic>
#include <cmath>
#include <cstdio>
#include <cstdint>
#include <cstdlib>
#include <vector>
#include <thread>

struct V {
    float x,y,z;
    V operator+(const V& q) const {return {x+q.x,y+q.y,z+q.z};}
    V operator*(float t) const {return {x*t,y*t,z*t};}
};
float saturate(float t){return std::max(0.f,std::min(1.f,t));}
float smooth(float t){t=saturate(t);return t*t*(3-2*t);}
float interpolate(float a,float b,float t){return a+(b-a)*t;}
float hash(uint32_t x){
    x^=x>>16; x*=0x7feb352du; x^=x>>15; x*=0x846ca68bu; x^=x>>16;
    return (x>>8)*(1.f/16777216);
}
float noise(V v){
    float a=floorf(v.x),b=floorf(v.y),c=floorf(v.z);
    const uint32_t i=int(a)+4093*int(b)+65521*int(c);
    float x=smooth(v.x-a),y=smooth(v.y-b),z=smooth(v.z-c);
    auto layer=[=](uint32_t j){
        return interpolate(interpolate(hash(j),hash(j+1),x),
                           interpolate(hash(j+4093),hash(j+4094),x),y);};
    return interpolate(layer(i),layer(i+65521),z);
}
float field(V p,int oct){
    // Wind tears the upper surfaces along an easterly axis.
    float fall=smooth((p.z-0.815f)*6.f)*smooth((2.84f-p.z)*1.25f);
    if(fall<=0.f)return 0.f;
    float inv=1/sqrtf(p.x*p.x+p.y*p.y+.2f);
    float northern=smooth((p.y*inv-.61f)*3.2f);
    float bank=smooth((fabsf(p.x*inv)-.146f)*3.65f);
    float gate=northern*(1-bank)*smooth((5.6f-p.y)*.65f);
    V v={p.x*.91f+p.z*.55f+42,p.y*.84f-3,p.z*1.89f+13};
    float macro=noise({v.x*.53f+1.24f,v.y*.61f,v.z*.29f});
    float cover=macro*.091f+.34f+northern*bank*.09f-.29f*gate;
    float sum=0.f,amp=.488f;
    for(int k=0;k<oct;k++){
        if(sum-amp*1.1f>(cover+.07f)*fall)return 0.f;
        sum+=(noise(v)-.456f)*amp;
        amp*=.592f;
        v=V{v.x*1.72f+v.y*1.08f,v.y*1.72f-v.x*1.08f,v.z*2.013f}+V{8.62f,27.28f,4.52f};
    }
    float cumulus=(cover-.50f)-(1.f-fall)*.39f-sum;
    return smooth((cumulus+.012f)*8.3f);
}
float incident(V p,V light){
    float v=0.f,dt=.072f,t=.047f;
    for(int i=0;i<6;i++){
        v+=field(p+light*t,4)*dt;
        t+=dt;dt*=1.68f;
    }
    return .84f*expf(-4.4f*v)+.16f*expf(-.66f*v);
}
int main(int argc,char** argv){
    int w=argc>1?atoi(argv[1]):6144,h=w/4;
    std::vector<uint8_t> rgb(w*h*3);
    std::atomic<int> row=0;
    auto bake=[&](){
        while(true){
            int y=row.fetch_add(1);if(y>=h)return;
            float lat=(y+.5f)*1.57079633f/h;
            for(int x=0;x<w;x++){
                float lon=((x+.5f)/w-.5f)*6.28318531f;
                V d={sinf(lon)*cosf(lat),cosf(lon)*cosf(lat),sinf(lat)};
                float start=.82f/d.z,stop=std::min(14.f,2.85f/d.z);
                float dt=std::max(.011f,(stop-start)/78.f);
                float opacity=0.f,day=0.f,late=0.f;
                for(float t=start+dt*hash(y*w+x);t<stop && opacity<.996f;t+=dt){
                    V p=d*t;
                    float rho=field(p,8);
                    if(rho<.0005f)continue;
                    float a=(1.f-opacity)*(1.f-expf(-rho*dt*7.9f));
                    float bounce=.113f*smooth(p.z-1.f);
                    day+=a*saturate(bounce+incident(p,{.904f,-.175f,.392f}));
                    late+=a*saturate(bounce+incident(p,{.314f,.915f,.247f}));
                    opacity+=a;
                }
                float fade=smooth((lat-.065f)*11.f);
                int i=(y*w+x)*3;
                rgb[i]=uint8_t(255*opacity*fade+.5f);
                rgb[i+1]=uint8_t(255*day*fade+.5f);
                rgb[i+2]=uint8_t(255*late*fade+.5f);
            }
        }
    };
    std::vector<std::thread> pool;
    for(int i=0;i<9;i++)pool.emplace_back(bake);
    for(auto& t:pool)t.join();
    printf("P6\n%d %d\n255\n",w,h);
    fwrite(rgb.data(),1,rgb.size(),stdout);
}
