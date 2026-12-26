/* KẾT NỐI hai trang web qua máy chủ MQTT (đổi địa chỉ ở CO.may trong baihoc.js).
   Trang cô giáo phát: <goc><phòng>/co    Điện thoại gửi: <goc><phòng>/hs
   Khung "Điện thoại thử" trong cùng trang đi đường postMessage, không cần mạng. */
function noiMang({vai,ma,nhan,tin,khung}){
 const thu=vai==='hs'&&(new URLSearchParams(location.search).has('thu')||/^thu:/.test(window.name)),goc=CO.goc+ma,ra=vai==='co'?'/co':'/hs',vao=vai==='co'?'/hs':'/co';let c=null,on=false;
 const doc=s=>{try{const o=typeof s==='string'?JSON.parse(s):s;if(o&&typeof o==='object')nhan(o)}catch{}};
 const nghe=e=>{if(vai==='co'?e.source!==khung?.()?.contentWindow:e.source!==parent)return;if(e.data?.cogiao===vao)doc(e.data.d)};addEventListener('message',nghe);
 if(thu)setTimeout(()=>tin('ok'),50);
 else if(window.mqtt){const may=new URLSearchParams(location.search).get('mq')||CO.may;
  try{c=mqtt.connect(may,{clientId:'cg'+Math.random().toString(36).slice(2,12),keepalive:30,reconnectPeriod:3000,connectTimeout:12000,clean:true});
   c.on('connect',()=>{on=true;c.subscribe(goc+vao,{qos:1});tin('ok')});c.on('message',(t,m)=>{if(m.length<9000)doc(m.toString())});c.on('close',()=>{on=false;tin('mat')});c.on('error',()=>{})}catch{tin('mat')}}
 else tin('mat');
 return{gui(o){const s=JSON.stringify(o);if(vai==='co')khung?.()?.contentWindow?.postMessage({cogiao:'/co',d:s},'*');else if(thu)parent.postMessage({cogiao:'/hs',d:s},'*');if(c&&on)c.publish(goc+ra,s,{qos:1,retain:vai==='co'})},
  dong(){removeEventListener('message',nghe);if(c){if(vai==='co'&&on)c.publish(goc+ra,'',{retain:true,qos:1});c.end()}}}}
/* Nghe và đọc tiếng Anh bằng chức năng có sẵn của trình duyệt */
const Nghe=window.SpeechRecognition||window.webkitSpeechRecognition;
function giongAnh(){try{const v=speechSynthesis.getVoices().filter(v=>/^en[-_]/i.test(v.lang));return v.find(v=>/female|samantha|aria|jenny|zira|sonia|libby|google us english|google uk english female/i.test(v.name))||v.find(v=>/en[-_]US/i.test(v.lang))||v[0]||null}catch{return null}}
try{speechSynthesis.getVoices()}catch{}
function docAnh(s,cham=1,xong){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s),v=giongAnh();if(v)u.voice=v;u.lang=v?.lang||'en-US';u.rate=.88*cham;u.pitch=1.06;u.onend=u.onerror=()=>xong?.();speechSynthesis.speak(u);return true}catch{xong?.();return false}}
