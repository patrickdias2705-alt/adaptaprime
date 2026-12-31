// Illustrative meshes traced from catalog silhouettes. Arbitrary units, never for fabrication.
// Run with node scripts/catalog-models.mjs. No run-time geometry code is shipped.
import { mkdirSync, writeFileSync } from "node:fs";

const directory = new URL("../public/models/catalog/", import.meta.url);
mkdirSync(directory, { recursive: true });
const tau = Math.PI * 2;
const materials = [
  ["Titanio", [0.73, 0.74, 0.76], 0.96, 0.224],
  ["Dourado", [0.96, 0.54, 0.115], 0.94, 0.24],
  ["Calcinavel", [0.81, 0.79, 0.75], 0.29, 0.35],
  ["Anel", [0.012, 0.014, 0.018], 0.05, 0.38],
  ["Acetinado", [0.66, 0.68, 0.71], 0.87, 0.34],
].map(([name, color, metallicFactor, roughnessFactor]) => ({
  name, pbrMetallicRoughness: { baseColorFactor: [...color, 1], metallicFactor, roughnessFactor },
}));

const parts = [];
const unit = a => a.map(x => x / (Math.hypot(...a) || 1));
const diff = (a,b) => a.map((x,i) => x - b[i]);
const cross = ([a,b,c],[x,y,z]) => [b*z-c*y,c*x-a*z,a*y-b*x];

// Follow the profile from the bottom up outside, then back down inside.
// Optional third coordinate blends a round section into a hexagonal one.
function turn(name, x, profile, material=0, {tilt=0, pivot=0, z=0, warp, segments=72}={}) {
  const ring = ([radius,h,hex=0], i) => {
    const t = i * tau/segments;
    const face = tau/6;
    const a = (t + face/2) % face - face/2;
    const r = Math.max(0.0001,radius) * (1 + hex*(Math.min(1.145,1/Math.cos(a))-1));
    const u = r*Math.sin(t), v = r*Math.cos(t);
    const [px,py,pz] = warp ? warp(u,h,v,t) : [u,h,v];
    return [x + px*Math.cos(tilt) + (py-pivot)*Math.sin(tilt),
      pivot + (py-pivot)*Math.cos(tilt) - px*Math.sin(tilt), pz+z];
  };
  const rows = profile.map(p => Array.from({length:segments},(_,i)=>ring(p,i)));
  const positions=[], normals=[], indices=[];
  for (const [j,row] of rows.entries()) {
    for (const [i,p] of row.entries()) {
      const tangent = diff(row[(i+1)%segments],row[(i+segments-1)%segments]);
      const up = diff(rows[j+1]?.[i] ?? p,p);
      const down = diff(p,rows[j-1]?.[i] ?? p);
      const normal = unit(cross(tangent,up.map((n,k)=>n+down[k])));
      positions.push(...p);
      normals.push(...normal);
      if (j) {
        const k = (j-1)*segments+i, l = (j-1)*segments+(i+1)%segments;
        indices.push(k,l,k+segments,l,l+segments,k+segments);
      }
    }
  }
  parts.push({name,material,positions,normals,indices});
}

function save(id) {
  const gltf={asset:{version:"2.0",generator:"Adapta Prime • ilustrativo"},scene:0,
    scenes:[{nodes:[]}],nodes:[],meshes:[],materials,accessors:[],bufferViews:[],buffers:[{byteLength:0}]};
  const buffers=[];
  function add(data, index=false){
    const buffer = Buffer.from(index ? new Uint16Array(data).buffer : new Float32Array(data).buffer);
    const offset = gltf.buffers[0].byteLength;
    const view = gltf.bufferViews.push({buffer:0,byteOffset:offset,byteLength:buffer.length})-1;
    gltf.buffers[0].byteLength+=buffer.length;
    buffers.push(buffer);
    const accessor={bufferView:view,componentType:index?5123:5126,count:data.length/(index?1:3),type:index?"SCALAR":"VEC3"};
    if (!index) {
      accessor.min=[Infinity,Infinity,Infinity]; accessor.max=[-Infinity,-Infinity,-Infinity];
      new Float32Array(buffer.buffer,buffer.byteOffset,buffer.length/4).forEach((n,i)=>{
        accessor.min[i%3]=Math.min(accessor.min[i%3],n);
        accessor.max[i%3]=Math.max(accessor.max[i%3],n);
      });
    }
    return gltf.accessors.push(accessor)-1;
  }
  for(const {name,material,positions,normals,indices} of parts){
    if (positions.length/3>65535 || !normals.every(Number.isFinite)) throw Error(name);
    gltf.scenes[0].nodes.push(gltf.nodes.length);
    gltf.nodes.push({name,mesh:gltf.meshes.length,scale:[0.001,0.001,0.001]});
    gltf.meshes.push({name,primitives:[{attributes:{POSITION:add(positions),NORMAL:add(normals)},material,indices:add(indices,true)}]});
  }
  const json=Buffer.from(JSON.stringify(gltf));
  const padded=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)]);
  const bin=Buffer.concat(buffers);
  const words=(...ns)=>Buffer.from(new Uint32Array(ns).buffer);
  writeFileSync(new URL(id+".glb",directory),Buffer.concat([
    words(0x46546c67,2,28+padded.length+bin.length,padded.length,0x4e4f534a),padded,
    words(bin.length,0x004e4942),bin]));
  parts.length=0;
}

function screw(x,r,h,n,material=0){
  // Wrap a helical crest around the core and fade into the shank at both ends.
  const rows=Array.from({length:n*16+1},(_,i)=>[r,h*i/(n*16)]);
  turn("Rosca",x,[[0,0],[r*.74,0],...rows,[r,h+.24],[0,h+.24]],material,{warp:(u,y,v,t)=>{
    const phase=y*n/h-t/tau;
    const crest=Math.max(0,Math.min(1,(Math.cos(tau*phase)+.47)*.75));
    const fade=Math.max(0,Math.min(1,y*n/h,(h-y)*n/h));
    const scale=.81+.19*crest*fade;
    return [u*scale,y,v*scale];
  },segments:60});
}
const bore=(r,y,hex=0)=>[[r*1.1,y,hex],[r,y-.09,hex],[r,y-.2,hex],[r,y-r*2,hex],[r*.86,y-r*2-.15,hex],[0,y-r*2-.15]];
const foot=(r,y=0)=>[[0,y],[r*.88,y],[r*.97,y+.08],[r,y+.25]];
const lip=(r,y)=>[[r,y-.18],[r*.99,y-.08],[r*.95,y],[r*.89,y]];
const head=(r,y)=>[[r,y,1],[r,y+.14,1],[r,y+2,1],[r*.95,y+2.15,1],[r*.94,y+2.2,1],...bore(r*.57,y+2.2)];
const waist=(base,r,y)=>[[base,y],[base*1.04,y+.7],[base*1.12,y+1.4],[base*1.24,y+2],[base*1.47,y+2.65],[r,y+3.1]];
function collar(x,y,r=4.4,hex=2.05){
  turn("Plataforma",x,[[0,y-.2],[r*.86,y-.2],[r,y],[r,y+.77],[r*.98,y+.86],[r*.81,y+.86],
    [r*.79,y+.94],[r*.64,y+3.02],[r*.61,y+3.11],[hex*1.14,y+3.11],...head(hex,y+3.1)]);
}

screw(-5.5,1.87,6.25,8);
turn("Munhão reto",-5.5,[...foot(2.04,6.32),[2.13,6.8],[2.49,13.6],...waist(2.5,4.45,14),
  [4.45,18.1],[4.39,18.21],[4.22,18.21],[3.84,18.3,.7],[3.25,25.56,.75],
  [3.18,25.76,.7],[3.05,25.8,.67],...bore(2.03,25.8)]);
turn("Munhão angulado • corpo",5,[...foot(2.1),[2.31,.65],[2.31,.83],[2.16,1.04],[2.2,7.2],
  [2.32,9.1],[2.48,10.2],[2.72,11.1],[3.06,11.8],[3.56,12.6],[4.12,13.34],[4.13,13.5],
  [4.13,16],[3.99,16.12],[0,16.12]],0,{warp:(x,y,z)=>[x,y-Math.max(0,(y-13.5)/2.62)*x*.47,z]});
turn("Munhão angulado • topo",5,[...foot(4.13,15.61),[4.15,16.98],[4.07,17.13],[3.88,17.16],
  [3.5,17.26,.75],[3.12,24.35,.75],[3.04,24.52,.72],[2.87,24.55,.67],...bore(1.96,24.55)],0,{tilt:.46,pivot:16});
save("munhoes");

function mini(x, height){
  screw(x,1.72,5,7);
  turn("Cone",x,[...foot(1.68,5),[1.78,height-1],[2.1,height-.33],[2.63,height],[3.9,height+.21],[0,height+.21]]);
  collar(x,height,4.42,1.98);
}
mini(0,11.6);
save("mini-pilar-cm");
mini(-4.9,10.2);
mini(4.9,6.3);
save("mini-pilar-reto");
screw(0,1.9,5.8,7);
turn("Haste",0,[...foot(1.48,5.6),[1.53,9.1],[3,9.4],[3.22,9.9],[0,9.9]]);
collar(0,9.75,4.92,2.11);
save("mini-pilar-he");

function bolt(x,r,h,length,hex=false){
  screw(x,r,h,7);
  turn("Parafuso",x,[...foot(.83*r,h),[.83*r,length],[.92*r,length+.09],[1.45*r,length+.1],[1.51*r,length+.18],
    ...(hex?[[1.51*r,length+.76], [1.39*r,length+.8],...head(1.13*r,length+.82)]:
      [...lip(1.51*r,length+2.65*r),...bore(.79*r,length+2.65*r,.9)])]);
}
function tube(x,r,h,hole,material=0){
  turn("Cilindro",x,[[hole,.1],[hole+.12,0],[r-.16,0],[r,.17],...lip(r,h),
    [hole+.15,h],[hole,h-.14],[hole,h-.27],[hole,.1]],material);
}
function grooves(radius,y,count,step,depth,dr=0) {
  const points=[];
  for(let j=0;j<count;j++){
    const r=radius+dr*j, a=y+j*step;
    points.push([r,a],[r,a+step*.53],[r-.06,a+step*.58],[r-depth,a+step*.61],
      [r-depth,a+step*.89],[r+dr-.06,a+step*.94]);
  }
  return points;
}
turn("Base",-3,[...foot(1.38),[1.38,.8],[1.44,.9],[1.96,4.91],[2.33,6.06],[3.23,7.54],[3.23,7.75],
  [2.61,7.75],[2.59,8.35],[2.28,8.48],[2.28,10.04],[2.16,10.1],[2.16,12],[2.02,12.14],[2.02,12.31],
  [2.14,12.42],...lip(2.12,14.33),...bore(1.36,14.33)]);
bolt(3,1,4.4,9.72);
save("t-base");
for(const [x,h] of [[-3.55,14.5],[3.55,10.1]]){
  screw(x,1.29,3.24,5);
  turn("Cicatrizador",x,[...foot(1.65,3.3),[1.87,h*.57],[2.24,h*.75],[3,h-.62],...lip(3,h),...bore(1.04,h,.2)]);
}
save("cicatrizadores");
for(const [x,r,h,m] of [[-3.4,2.34,10.6,0],[3.4,2.08,9.25,1]]){
  turn("Análogo",x,[...foot(r),...grooves(r,3,3,1.5,.37),[r,h],[r*1.15,h+.1],[r*1.15,h+1.02],
    [r*.92,h+1.08],[r*.91,h+2],[r*.6,h+3.38],[r*.52,h+3.45],...bore(.95,h+3.45)],m);
}
save("analogos");
for(const [x,h] of [[-5,13.3],[5,11.32]]){
  turn("Transferente",x,[...foot(1.95),[2.02,2.25],[2.47,2.37],...grooves(2.48,2.5,3,1.35,.51),
    [2.47,6.58],[2.47,h-4.23],[1.87,h-4.15],[1.84,h-3.95],[2.46,h-3.4],[2.46,h-2.49],
    [2.07,h-2.4],[2.07,h-2.16],[2.46,h-2.04],...lip(2.46,h),...bore(1.5,h)]);
}
turn("Pino",0,[...foot(.53),[.53,12.5],[1,12.56],...lip(1,14.87),...bore(.57,14.87)]);
save("transferentes");

turn("UCLA titânio",-2.65,[...foot(1.78),[1.78,1],[2.19,1.12],[2.19,1.9],[1.89,2],
  ...grooves(1.92,4.37,2,2.78,.16,-.06),...lip(1.79,12.94),...bore(1.19,12.94)]);
bolt(3.2,.86,2.8,3.44);
save("ucla-titanio");

turn("Base CrCo",-2.57,[...foot(1.11),[1.12,.74],[1.19,.84],[1.55,4.05],[2.1,5.74],[2.1,6.4],[0,6.4]]);
turn("Corpo",-2.57,[...foot(2.23,6.28),[2.15,10.92],...grooves(2.12,10.94,4,.98,.13,-.066),
  ...lip(1.84,15.8),...bore(1.31,15.8)],2);
bolt(2.53,.73,3,6.25);
save("ucla-crco");
turn("UCLA vertical",-3.95,[[1.78,.1],[2.83,0],[3.01,.19],[3.46,2.04],[3.44,2.21],[2.87,2.26],...lip(2.87,17.3),
  [1.95,17.3],[1.78,17.14],[1.78,.1]],2);
turn("UCLA horizontal",4.13,[[2,0,1],[2.92,0],[3.06,.42],[3.44,1.84],[3.44,2],[2.79,2.1],...lip(2.79,12),
  [1.95,12],[1.8,11.83],[1.8,2.12],[2,2,1],[2,0,1]],2,{warp:(u,y,v)=>[u,3.5+v,6-y]});
bolt(3.5,1.04,3.77,5.19);
for(const part of parts.slice(-2))for(let i=1;i<part.positions.length;i+=3)part.positions[i]+=8.5;
save("ucla");

turn("Pilar",-3.65,[[0,0],[1.46,0,1],[1.5,.15,1],[1.5,1.37,1],[1.93,1.5],[2.13,5.86],...waist(2.18,3.84,6.11),
  [3.84,9.98],[3,10.1],[2.52,11.95,.6],[2.36,12.25,.6],...bore(1.64,12.25)]);
bolt(2.45,.96,4.1,12.5,true);
save("pilares");
for(const [x,tilt] of [[-4.1,0],[4.1,-.32]]){
  turn("Base",x,[...foot(3.04),[3.04,2.64],[3.03,2.76],[0,2.76]],0,{warp:(u,y,v)=>[u,y-u*tilt*y/2.76,v]});
  turn("Pilar universal",x,[...foot(2.88,2.28),[2.95,2.65],...lip(2,12.8),...bore(1.58,12.8)],0,{tilt,pivot:2.7});
}
save("universal");
turn("Proteção",0,[[5.07,.07],[6.04,0],[6.3,.07],[6.39,.2],[6.4,.32],[6.26,.45],[4.85,10.47],
  [4.76,10.74],[4.44,10.91],[4.1,11],[.87,11],[.74,10.9],[.74,9.77],[3.59,9.77],[3.78,9.6],[5.07,.07]]);
save("cilindros");
for (const down of [false,true]){
  turn("Calcinável",down?3.94:-4.44,[[2.91,.1],[3,0],[3.51,0],[3.56,.14],...grooves(3.55,.28,6,1.42,.09,-.14),
    ...lip(2.69,9.6),[2.28,9.6],[2.18,9.45],[2.91,.1]],2,down?{warp:(u,y,v)=>[u,3.6+v,4.3-y]}:{});
}
save("calcinavel");
bolt(-2.8,.84,3.5,5.84);
bolt(2.5,.95,4.7,13.3,true);
save("parafusos");
screw(0,2.18,3.95,6);
turn("Tampa",0,[...foot(2.46,4),[3.3,10.9],[3.67,11.59],[4.1,11.79],...lip(4.1,13.25),...bore(1.44,13.25,1)]);
save("cobertura");
screw(-3,1.31,3.5,6);
turn("Pilar bola",-3,[...foot(1.16,3.42),[1.18,4.93],[1.52,5.12],[1.63,6],[1.79,8.24],[2.76,10.38],
  [2.76,11.02],[2.62,11.36],[1.74,11.52,1],[1.7,12.6,1],[1.03,12.73],[1.03,13.52],
  ...Array.from({length:22},(_,i)=>[1.34*Math.cos(-.71+i*.10861),14.38+1.34*Math.sin(-.71+i*.10861)])]);
turn("Cápsula",3.06,[[1.12,8],[1.73,8],[1.73,8.7],[1.44,8.92],[1.44,9.9],[1.73,10.05],...lip(1.73,10.95),[1.12,10.95],[1.12,8]]);
function ring(x,y,r,w,warp,material=0){
  turn("Aro",x,Array.from({length:21},(_,i)=>[r+w*Math.cos(i*tau/20),y+w*Math.sin(i*tau/20)]),material,{warp});
}
for(const y of [3.06,5.81])ring(3.06,y,1.13,.44,undefined,3);
save("oring");
tube(1,3.28,13,2.59);
bolt(-4.65,1.09,3.52,4.8);
save("pilar-solda");
for(let i=0;i<3;i++)ring(-4,0,5.14+.13*i,.099,(u,h,v)=>[u,5.61-v,h+i*.19+u*i*.045]);
turn("Barra",6,[...foot(.94),...lip(.94,13.2),[0,13.2]],4,{tilt:.38,pivot:6.6});
save("titanio");
