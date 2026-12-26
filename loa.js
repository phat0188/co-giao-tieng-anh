/* GIỌNG CÔ: phát câu đã thu sẵn (giong-vi.js, giong-en.js) nên máy nào cũng nghe được.
   Câu mới chưa thu, ví dụ thầy cô vừa thêm trong baihoc.js, sẽ đọc bằng giọng có sẵn trong máy. */
const LOA={ac:null,am:0,nguon:null,luot:0,nho:new Map()};
const khoaCau=s=>s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}' ]/gu,' ').replace(/\s+/g,' ').trim();
function moLoa(){try{LOA.ac=LOA.ac||new(window.AudioContext||window.webkitAudioContext)();if(!LOA.do){const g=LOA.ac.createGain(),a=LOA.do=LOA.ac.createAnalyser();a.fftSize=512;g.gain.value=1.15;LOA.ra=g;g.connect(a);a.connect(LOA.ac.destination);LOA.mau=new Uint8Array(512)}LOA.ac.resume()}catch{}return LOA.ac}
function mauTieng(ng,s,cham){const k=khoaCau(s),G=window.GIONG?.[ng];if(!G)return null;return cham&&G[k+'~']?k+'~':G[k]?k:null}
async function giaiMa(ng,k){const id=ng+k;if(!LOA.nho.has(id)){const b=atob(GIONG[ng][k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const d=await LOA.ac.decodeAudioData(u.buffer);if(LOA.nho.size>80)LOA.nho.delete(LOA.nho.keys().next().value);LOA.nho.set(id,d)}return LOA.nho.get(id)}
function tatLoa(){LOA.luot++;try{LOA.nguon?.stop()}catch{}LOA.nguon=null;LOA.am=0;try{speechSynthesis.cancel()}catch{}}
/* tách câu: thử cả câu trước, rồi từng câu nhỏ, rồi phần trước và sau dấu hai chấm */
function tachCau(ng,s,cham){if(mauTieng(ng,s,cham))return[s];const r=[];for(const c of s.split(/(?<=[.!?])\s+/))if(mauTieng(ng,c,cham))r.push(c);else if(c.includes(': '))r.push(...c.split(/(?<=:)\s+/));else r.push(c);return r}
function giongMay(ng,s,cham,xong){try{const ds=speechSynthesis.getVoices(),v=ng==='vi'?giongViet():giongAnh();if(ds.length&&!v)return xong(false);const u=LOA.cau=new SpeechSynthesisUtterance(s);if(v)u.voice=v;u.lang=ng==='vi'?'vi-VN':'en-US';u.rate=(ng==='vi'?1:.88)*cham;u.pitch=1.06;let het=false;const x=k=>{if(!het){het=true;clearTimeout(t);xong(k)}};u.onend=()=>x(true);u.onerror=()=>x(false);const t=setTimeout(()=>x(false),2500+s.length*130);speechSynthesis.speak(u)}catch{xong(false)}}
async function phatCau(ng,s,cham=1){tatLoa();const l=LOA.luot;let co=false;for(const c of(Array.isArray(s)?s:tachCau(ng,s,cham<.75))){if(l!==LOA.luot)return co;const k=mauTieng(ng,c,cham<.75);
  if(k&&moLoa()&&LOA.ac.state!=='closed'){try{await Promise.race([LOA.ac.resume(),new Promise(r=>setTimeout(r,400))]);if(LOA.ac.state!=='running')throw 0;const d=await giaiMa(ng,k);if(l!==LOA.luot)return co;await new Promise(r=>{const n=LOA.nguon=LOA.ac.createBufferSource();n.buffer=d;n.connect(LOA.ra);const t=setTimeout(r,d.duration*1000+800);n.onended=()=>{clearTimeout(t);r()};n.start()});co=true;continue}catch{}}
  if(l===LOA.luot&&await new Promise(r=>giongMay(ng,c,cham,r)))co=true}
 return co}
/* độ to của tiếng đang phát, để môi cô mấp máy theo */
function doTo(){if(!LOA.nguon||!LOA.do)return LOA.am=0;LOA.do.getByteTimeDomainData(LOA.mau);let t=0;for(const v of LOA.mau)t+=(v-128)**2;return LOA.am=Math.min(1,Math.sqrt(t/512)/22)}
