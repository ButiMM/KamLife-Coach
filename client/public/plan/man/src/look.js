import * as T from "three";
export const COL = { skin: 0x7a4a30, cloth: 0x2c3f6e, ember: 0xff6a1a, shoe: 0xf2f4f8, ground: 0x0f1a31, frame: 0x44557f, steel: 0xc6cfdd, pad: 0x26324f, iron: 0x2b3655 };
export function bodyMaterial(sex, k) {
  const m = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.52, sheen: 0.35, sheenRoughness: 0.5, sheenColor: new T.Color(0xb56a48) }), pulse = { value: 1 }; m.userData.pulse = pulse;
  m.onBeforeCompile = s => {
    s.uniforms.uPulse = pulse; s.uniforms.uSkin = { value: new T.Color(COL.skin) }; s.uniforms.uCloth = { value: new T.Color(COL.cloth) }; s.uniforms.uHot = { value: new T.Color(0xff5a0a) }; s.uniforms.uShoe = { value: new T.Color(COL.shoe) }; s.uniforms.uHair = { value: new T.Color(0x0c0908) };
    const fn = `
float edge(float d){ float w=fwidth(d)+1e-5; return smoothstep(-w,w,d); }
vec4 zones(vec3 p){ p/=${k.toFixed(4)}; float x=abs(p.x), arm=step(.0,x-(.150+max(0.,1.30-p.z)*.42));
 float leg=min(p.z-${sex === "f" ? ".135" : ".56"}, ${sex === "f" ? "1.02" : "1.0"}-p.z); if(x>.225&&p.z>.72) leg=-1.;
 float neck=length(vec2(x/${sex === "f" ? ".088" : ".085"},(p.z-1.475)/(p.y<0.?${sex === "f" ? ".135" : ".10"}:.09)))-1.;
 float top=min(min(p.z-${sex === "f" ? "1.115" : ".93"},neck*.08),(${sex === "f" ? ".128" : ".150"}+max(0.,1.30-p.z)*.30)-x); if(p.z>1.5) top=-1.;
 float shoe=.0975-p.z; float line=${sex === "f" ? "-.105" : "-.10"}+max(0.,1.655-p.z)*${sex === "f" ? "1.05" : "1.5"}; float hair=min(min(p.y-line,p.z-(p.y>.0?1.545:1.575)),p.y-.012+max(0.,p.z-1.585)*4.);
 return vec4(max(leg,top),shoe,hair,leg); }`;
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\nattribute vec3 rest; attribute float heat; varying vec3 vRest; varying float vHeat;${fn.replace(/float edge[^}]*}/, "")}`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>\nvRest=rest; vHeat=heat; vec4 zz=zones(rest); transformed+=objectNormal*(clamp(zz.x/.006,0.,1.)*.0045+clamp(zz.z/.01,0.,1.)*${sex === "f" ? ".012" : ".006"});`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vRest; varying float vHeat; uniform float uPulse; uniform vec3 uSkin,uCloth,uHot,uShoe,uHair;${fn}`)
      .replace("#include <color_fragment>", `vec4 zz=zones(vRest); vec3 c=uSkin; float cl=edge(zz.x),sh=edge(zz.y),ha=edge(zz.z); c=mix(c,uCloth,cl); if(zz.w>0.) c=mix(c,uCloth*${sex === "f" ? "1." : ".42"},cl); float sd=${sex === "f" ? "zz.x" : "(zz.w>0.?zz.w:zz.x)"}; float seam=edge(.0035-abs(sd-.004))*cl; c=mix(c,uHot,seam*.9); c=mix(c,uShoe,sh); c=mix(c,vec3(.95,.2,.02),sh*edge(.0205-vRest.z)); c=mix(c,vec3(.95,.2,.02),sh*edge(vRest.z-.074)); c=mix(c,uHair,ha); float ht=smoothstep(.08,.75,vHeat)*uPulse*(1.-sh)*(1.-ha); diffuseColor.rgb=mix(c,uHot,ht*.86);`)
      .replace("#include <roughnessmap_fragment>", `float roughnessFactor=mix(roughness,.82,max(cl,ha));`)
      .replace("#include <emissivemap_fragment>", `totalEmissiveRadiance+=uHot*ht*.34;`);
  };
  return m;
}
