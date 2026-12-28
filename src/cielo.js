// Cielo: gradiente atmosférico + cúmulos procedurales horneados a un mapa equirectangular (una sola vez por hora elegida).
import * as T from 'three';
const RAD = Math.PI / 180;
// Posición solar real: Huánuco (−9.89°, −76.22°), 1 de diciembre
export function sol(hora) { const lat = -9.89 * RAD, dec = -21.9 * RAD, ha = (hora - 11.9) * 15 * RAD; const alt = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(ha)); const e = -Math.cos(dec) * Math.sin(ha), n = Math.cos(lat) * Math.sin(dec) - Math.sin(lat) * Math.cos(dec) * Math.cos(ha); return { alt, v: new T.Vector3(e, Math.sin(alt), -n).normalize() }; }
const FS = `precision highp float; varying vec2 vUv; uniform vec3 S; uniform vec3 cS; uniform float nub,des;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
float den(vec3 p){float b=fbm(p*.42);float d=fbm(p*1.55+4.);return smoothstep(nub,nub+.13,b*.72+d*.34);}
void main(){ float th=(vUv.x-.5)*6.2831853,ph=(vUv.y-.5)*3.14159265; vec3 d=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));
 float y=max(d.y,0.); float mu=max(dot(d,S),0.); float dia=smoothstep(-.02,.35,S.y);
 vec3 zen=mix(vec3(.08,.12,.28),vec3(.10,.25,.58),dia),hor=mix(vec3(.95,.52,.28),vec3(.62,.76,.93),dia); vec3 c=mix(hor,zen,pow(clamp(y*1.25,0.,1.),.52));
 c+=cS*(pow(mu,6.)*.10+pow(mu,48.)*.22+pow(mu,420.)*.9)*mix(.42,1.,dia); 
 if(d.y>.015){ vec3 col=vec3(0.);float al=0.; for(int k=0;k<10;k++){ float H=1.+float(k)*.075; vec3 p=d*(H/(d.y+.16)); p=vec3(p.x*1.15,float(k)*.16,p.z*1.15)+vec3(3.1,0.,7.7); float q=den(p); if(q>.01){ float s=den(p+S*.3); float lum=mix(1.,.25,s*.95)*mix(.8,1.05,float(k)/9.); vec3 cl=mix(vec3(.42,.47,.56),vec3(1.06,1.045,1.02),lum)*mix(vec3(.9,.6,.45),vec3(1.),dia)*1.12; cl+=cS*pow(mu,10.)*.35*(1.-q)*mix(.45,1.,dia); float a=q*.42*(1.-al); col+=cl*a; al+=a; } } float f=smoothstep(.015,.16,d.y); c=mix(c,c*(1.-al)+col,f*.97); }
 if(d.y<0.) c=mix(hor,vec3(.36,.33,.27)*mix(.4,1.,dia),smoothstep(0.,-.12,d.y));
 float l=dot(c,vec3(.3,.59,.11)); c=mix(c,vec3(l)*vec3(1.03,1.,.96),des); gl_FragColor=vec4(c,1.); }`;
export class Cielo {
  constructor(r, W) { this.r = r; this.rt = new T.WebGLRenderTarget(W, W / 2, { type: T.HalfFloatType, magFilter: T.LinearFilter, minFilter: T.LinearFilter }); this.rt.texture.mapping = T.EquirectangularReflectionMapping; this.rt.texture.wrapS = T.RepeatWrapping; this.m = new T.ShaderMaterial({ uniforms: { S: { value: new T.Vector3() }, cS: { value: new T.Color() }, nub: { value: .505 }, des: { value: 0 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: FS, depthTest: false, depthWrite: false, toneMapped: false }); this.e = new T.Scene(); this.e.add(new T.Mesh(new T.PlaneGeometry(2, 2), this.m)); this.e.children[0].frustumCulled = false; this.c = new T.Camera(); this.pm = new T.PMREMGenerator(r); }
  hornea(hora) { const s = sol(hora), k = T.MathUtils.smoothstep(s.alt, 0, .7), cS = new T.Color(1, .55 + .4 * k, .28 + .62 * k); this.m.uniforms.S.value.copy(s.v); this.m.uniforms.cS.value.copy(cS); const a = this.r.getRenderTarget(), pinta = d => { this.m.uniforms.des.value = d; this.r.setRenderTarget(this.rt); this.r.render(this.e, this.c); }; pinta(.62); const v = this.env; this.env = this.pm.fromEquirectangular(this.rt.texture); v?.dispose(); pinta(0); this.r.setRenderTarget(a); return { fondo: this.rt.texture, env: this.env.texture, s, cS, k }; }
}
