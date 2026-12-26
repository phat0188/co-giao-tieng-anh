/* ĐIỀU KHIỂN BẰNG GIỌNG NÓI
   Ở phòng chờ: cô nghe TIẾNG VIỆT để điều hướng. Vào lớp: cô nghe TIẾNG ANH để trò chuyện.
   Thêm cách nói khác: sửa các mẫu bên dưới (viết không dấu, chữ thường). */
const boDau=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const MAU_CHU=[['hello',/lam quen|gioi thieu|chao hoi|ban than|gia dinh|chu de (so )?(1|mot)\b|^(so )?(1|mot)$/],['school',/truong hoc|truong lop|nha truong|truong cua em|mon hoc|chu de (so )?(2|hai)\b|^(so )?(2|hai)$/],['hobby',/so thich|the thao|giai tri|chu de (so )?(3|ba)\b|^(so )?(3|ba)$/],['food',/mon an|do an|thuc an|do uong|an uong|am thuc|chu de (so )?(4|bon)\b|^(so )?(4|bon)$/],['light',/anh sang|guong|khoa hoc|chu de (so )?(5|nam)\b|^(so )?(5|nam)$/]];
const MAU_VIEC=[['tu',/tu vung|hoc tu|tu moi/],['bai',/bai tap|lam bai|kiem tra|do vui|tro choi/],['noi',/tro chuyen|noi chuyen|giao tiep|hoi thoai|luyen noi|vao lop|vao hoc|hoc bai|hoc tieng anh|bat dau/]];
function hieuLenh(s){const b=boDau(s),goi=/\bco (oi|sen|giao)\b/.test(b),chu=MAU_CHU.find(x=>x[1].test(b))?.[0]||null,viec=MAU_VIEC.find(x=>x[1].test(b))?.[0]||null;let khac=null;const bat=!/\b(tat|bo|an|dong|khong)\b/.test(b);
 if(/phong cho|ra choi|nghi hoc|nghi thoi|dung lai|dung hoc|^(co oi )?dung$|thoat|quay lai|quay ve|ve man hinh/.test(b))khac='cho';
 else if(/dap an|het gio/.test(b))khac='dapan';
 else if(/tam biet|chao co em ve|hen gap lai/.test(b))khac='bye';
 else if(/ma phong|ma lop/.test(b))khac='ma';
 else if(/may ban|bao nhieu ban|bao nhieu hoc sinh|co ai|nhung ai/.test(b))khac='dem';
 else if(/may gio/.test(b))khac='gio';
 else if(/phu de/.test(b))khac=['vi',bat];else if(/hologram|chieu (len|vao) hop/.test(b))khac=['holo',bat];else if(/lat guong|lat hinh/.test(b))khac=['flip',bat];else if(/phong kin/.test(b))khac=['kin',bat];
 else if(/cai dat|bang dieu khien/.test(b))khac=bat?'caidat':'dongcaidat';
 else if(/tro giup|giup em|noi gi|lam duoc gi|nhu the nao|huong dan/.test(b))khac='giup';
 return{goi,chu,viec,khac}}
/* lệnh tiếng Anh khi đang trong lớp */
function lenhAnh(t){if(/^(please )?(stop|go back|go home|finish|exit)( please| now)?$|stop (the )?(lesson|class)|go back to (the )?(menu|lobby)/.test(t))return'cho';if(/(do|start|open|go to) (the |some |an )?(exercise|exercises|quiz|test)/.test(t))return'bai';if(/(learn|start|open|go to) (the |some |new )?(vocabulary|words|new words)/.test(t))return'tu';if(/^(skip|next|next question)( please)?$/.test(t))return'next';return null}
function giongViet(){try{const v=speechSynthesis.getVoices().filter(v=>/^vi/i.test(v.lang));return v.find(x=>/female|nữ|hoaimy|google/i.test(x.name))||v[0]||null}catch{return null}}
function docViet(s,xong){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.voice=giongViet();u.lang='vi-VN';u.rate=1;u.pitch=1.08;u.onend=u.onerror=()=>xong?.();speechSynthesis.speak(u)}catch{xong?.()}}
