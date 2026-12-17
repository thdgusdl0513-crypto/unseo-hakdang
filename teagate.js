/* 🍵 마당 한쪽의 '다정 찻집' 입구 · 가까이 가면 들어가기 버튼 → teahouse.html */
(function(){
const X=17.8,Z=-3;
const M=c=>new THREE.MeshLambertMaterial({color:c});
function label(lines,w,h,bg,fg,font){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle='#c89b52';g.lineWidth=8;g.strokeRect(6,6,w-12,h-12);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
  lines.forEach((l,i)=>{g.font=l[1]||font;g.fillText(l[0],w/2,h*(i+1)/(lines.length+1));});const t=new THREE.CanvasTexture(cv);t.anisotropy=4;return new THREE.MeshBasicMaterial({map:t});}
function build(){const G=new THREE.Group();G.position.set(X,0,Z);G.rotation.y=-Math.PI/2;/* 앞(+z)이 마당 가운데(-x)를 보게 */
  const add=(geo,mat,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);if(rx||ry||rz)m.rotation.set(rx||0,ry||0,rz||0);m.castShadow=true;m.receiveShadow=true;G.add(m);return m;};
  /* 기단 · 벽 · 기둥 (한옥) */
  add(new THREE.BoxGeometry(3.4,.3,3),M(0xb8a58a),0,.15,0);
  add(new THREE.BoxGeometry(3,2.1,2.5),M(0xf3e3c3),0,1.35,-.1);
  [[-1.5,1.15],[1.5,1.15],[-1.5,-1.35],[1.5,-1.35]].forEach(([x,z])=>add(new THREE.BoxGeometry(.2,2.3,.2),M(0x7a4e2e),x,1.4,z));
  add(new THREE.BoxGeometry(3.2,.18,2.7),M(0x8f5d37),0,2.45,-.1);
  /* 창호 (띠살) · 문 */
  const win=add(new THREE.BoxGeometry(.9,1,.05),M(0xfff2cf),-.85,1.45,1.16);
  for(let i=0;i<6;i++)add(new THREE.BoxGeometry(.03,1,.06),M(0x9b6a40),-1.25+i*.16,1.45,1.18);
  [1.15,1.55,1.85].forEach(y=>add(new THREE.BoxGeometry(.9,.03,.06),M(0x9b6a40),-.85,y,1.18));
  add(new THREE.BoxGeometry(.9,1.7,.06),M(0x6e4528),.75,1.15,1.16);
  const glow=add(new THREE.BoxGeometry(.7,1.4,.07),new THREE.MeshBasicMaterial({color:0xffd98a}),.75,1.1,1.17);
  /* 기와 지붕 (모서리가 살짝 들린 우진각) */
  const roof=add(new THREE.ConeGeometry(2.45,1.15,4,1,true),M(0x4a4f55),0,3.08,-.1,0,Math.PI/4,0);roof.scale.set(1.15,1,1.02);
  add(new THREE.BoxGeometry(3.9,.12,3.5),M(0x3a3f45),0,2.55,-.1);
  [[-1.95,1.65],[1.95,1.65],[-1.95,-1.85],[1.95,-1.85]].forEach(([x,z])=>add(new THREE.ConeGeometry(.12,.4,6),M(0x3a3f45),x,2.72,z,x<0?.0:0,0,x<0?.6:-.6));
  add(new THREE.SphereGeometry(.14,8,6),M(0xd65a4a),0,3.85,-.1);
  /* 서까래 끝 단청 */
  for(let i=0;i<9;i++){const x=-1.6+i*.4;add(new THREE.CylinderGeometry(.07,.07,.08,10),M(0x3f8f7a),x,2.42,1.25,Math.PI/2);add(new THREE.CylinderGeometry(.035,.035,.09,8),M(0xd65a4a),x,2.42,1.26,Math.PI/2);}
  /* 현판 */
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.5),label([['茶情','bold 120px serif']],512,170,'#3e2a1c','#e9c27a'));sign.position.set(0,2.2,1.24);G.add(sign);
  /* 서양풍 줄무늬 차양 */
  const aw=new THREE.Group();for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.38,.04,.9),M(i%2?0xfbf4e6:0x3f8f7a));m.position.set(-1.33+i*.38,0,0);aw.add(m);}aw.position.set(0,1.98,1.6);aw.rotation.x=.35;G.add(aw);
  /* 청사초롱 */
  const lan=new THREE.Group();const l1=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.2,10),M(0xc8323a));l1.position.y=.1;const l2=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.16,10),M(0x2f5fa8));l2.position.y=-.08;lan.add(l1,l2);lan.position.set(-1.55,1.95,1.45);G.add(lan);
  const ll=new THREE.PointLight(0xffc77a,.6,5);ll.position.set(.5,1.6,2.2);G.add(ll);
  /* 앞마당: 작은 원탁 + 의자 두 개 + 입간판 */
  add(new THREE.CylinderGeometry(.5,.5,.06,20),M(0xfbf6ec),-.2,.78,2.55);add(new THREE.CylinderGeometry(.05,.05,.75,8),M(0x7a4e2e),-.2,.4,2.55);
  add(new THREE.CylinderGeometry(.08,.11,.1,12),M(0xffffff),-.3,.86,2.5);add(new THREE.CylinderGeometry(.065,.065,.02,12),M(0xc8893a),-.3,.915,2.5);
  [[-.9,2.55],[.5,2.55]].forEach(([x,z])=>{add(new THREE.BoxGeometry(.4,.06,.4),M(0x3f7a5e),x,.45,z);add(new THREE.BoxGeometry(.05,.45,.05),M(0x5e3b22),x,.22,z);});
  const board=new THREE.Mesh(new THREE.PlaneGeometry(.75,.95),label([['다정 찻집','bold 64px serif'],['고민을 들어주는','40px serif'],['찻집이에요 🍵','40px serif']],300,380,'#2f3a33','#f6ecd4'));board.position.set(1.35,.65,2.45);board.rotation.y=-.35;board.rotation.x=-.12;G.add(board);
  add(new THREE.BoxGeometry(.05,1.2,.05),M(0x7a4e2e),1.35,.6,2.35);
  G.userData.tea=true;return {G,glow};}
let BUILT=null,t0=performance.now();
function ensure(){try{if(typeof cache==='undefined'||!cache.campus)return;const sp=cache.campus;if(sp.__tea)return;sp.__tea=true;const b=build();sp.G.add(b.G);
  sp.obs.push({x:X,z:Z,r:1.9});sp.obs.push({x:X-2.75,z:Z,r:.55});
  sp.triggers.push({x:X-2.6,z:Z,r:2.3,act:'tea',title:'다정 찻집 들어가기',sub:'고민을 들어주는 찻집'});
  if(sp.tick)sp.tick.push(t=>{b.glow.material.color.setHSL(.11,1,.72+Math.sin(t*2)*.06);});}catch(e){console.warn('teagate',e);}}
window.TEA_POS={x:X,z:Z};
/* 학당 지도 목록에 찻집 추가 */
function addMapItem(){const L=document.getElementById('mapList');if(!L||document.getElementById('mapTea'))return;const b=document.createElement('button');b.id='mapTea';b.type='button';
  b.innerHTML='<span class="ic">🍵</span><span><b>다정 찻집</b><small>마당 오른쪽 · 고민을 들어주는 찻집</small></span><em>쉬어 가기</em>';
  b.addEventListener('click',()=>{try{goNear('campus',X-3.2,Z);setTimeout(()=>{try{me.root.rotation.y=-Math.PI/2;camYaw=-Math.PI/2;camManual=performance.now();}catch(e){}},ST.space==='campus'?30:650);setTimeout(()=>{try{toast('🍵 다정 찻집 앞이에요<small>아래 \'다정 찻집 들어가기\'를 눌러요</small>');}catch(e){}},700);}catch(e){window.openTeahouse();}});
  const c=L.querySelector('[data-go="campus"]');if(c&&c.nextSibling)L.insertBefore(b,c.nextSibling);else L.appendChild(b);}
addMapItem();
ensure();setInterval(()=>{ensure();addMapItem();},1500);
window.openTeahouse=()=>{try{if(typeof pushPresence==='function')pushPresence(true);}catch(e){}location.href='teahouse.html?back';};
})();
