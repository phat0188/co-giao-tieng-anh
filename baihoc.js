/* ═════ NỘI DUNG BÀI HỌC: thầy cô sửa, thêm chủ đề ở đây ═════
   tu  : từ vựng   {e: tiếng Anh, i: phiên âm, v: nghĩa, h: hình}
   noi : trò chuyện {q: câu cô hỏi, v: nghĩa, g: câu gợi ý, t: từ khóa mong đợi, r: cô đáp}
   bai : bài tập   chon = trắc nghiệm, nghe = nghe rồi chọn, xep = xếp câu, noi = nói theo cô
         d = vị trí đáp án đúng, tính từ 0                                                        */
const BAI=[
{id:'hello',en:'Hello!',vi:'Làm quen',mau:'#ffd23e',
 tu:[{e:'name',i:'/neɪm/',v:'tên',h:'🏷️'},{e:'friend',i:'/frend/',v:'bạn bè',h:'🧑‍🤝‍🧑'},{e:'family',i:'/ˈfæməli/',v:'gia đình',h:'👨‍👩‍👧'},{e:'hometown',i:'/ˈhəʊmtaʊn/',v:'quê hương',h:'🏡'},{e:'age',i:'/eɪdʒ/',v:'tuổi',h:'🎂'},{e:'favourite',i:'/ˈfeɪvərɪt/',v:'yêu thích nhất',h:'⭐'}],
 noi:[{q:"What's your name?",v:'Em tên là gì?',g:'My name is Nam.',t:['name','am',"i'm"],r:'Nice to meet you!'},
  {q:'How are you today?',v:'Hôm nay em thế nào?',g:"I'm fine, thank you.",t:['fine','good','great','well','happy','tired','ok','okay'],r:'Thank you for telling me.'},
  {q:'Where do you live?',v:'Em sống ở đâu?',g:'I live in Can Tho.',t:['live','from','can','tho','city','village'],r:'That sounds like a lovely place.'},
  {q:'How many people are there in your family?',v:'Gia đình em có mấy người?',g:'There are four people in my family.',t:['there','people','two','three','four','five','six','seven','parents','brother','sister'],r:'What a nice family!'}],
 bai:[{k:'chon',q:'Nice to ____ you!',v:'Rất vui được gặp bạn!',lc:['meet','make','miss'],d:0},
  {k:'nghe',doc:'Hi! My name is Lan and I am twelve years old.',q:'How old is Lan?',lc:['Ten','Eleven','Twelve'],d:2},
  {k:'xep',v:'Tôi sống ở Cần Thơ với gia đình.',ds:['I','live','in','Can Tho','with','my family']},
  {k:'chon',q:'____ are you from? I am from Viet Nam.',v:'Bạn từ đâu đến?',lc:['What','Where','Who'],d:1},
  {k:'noi',cau:'Nice to meet you. My name is Nam.',v:'Rất vui được gặp bạn. Tôi tên là Nam.'}]},
{id:'school',en:'My school',vi:'Trường học của em',mau:'#7fd4ff',
 tu:[{e:'classroom',i:'/ˈklɑːsruːm/',v:'phòng học',h:'🏫'},{e:'subject',i:'/ˈsʌbdʒɪkt/',v:'môn học',h:'📚'},{e:'uniform',i:'/ˈjuːnɪfɔːm/',v:'đồng phục',h:'👕'},{e:'library',i:'/ˈlaɪbrəri/',v:'thư viện',h:'📖'},{e:'break time',i:'/ˈbreɪk taɪm/',v:'giờ ra chơi',h:'🔔'},{e:'homework',i:'/ˈhəʊmwɜːk/',v:'bài tập về nhà',h:'✏️'}],
 noi:[{q:'What grade are you in?',v:'Em học lớp mấy?',g:"I'm in grade seven.",t:['grade','six','seven','eight','nine','class'],r:'Great! That is an exciting year.'},
  {q:'How do you go to school?',v:'Em đi học bằng gì?',g:'I go to school by bike.',t:['bike','bus','foot','walk','motorbike','car','boat','bicycle'],r:'Please travel safely!'},
  {q:"What's your favourite subject?",v:'Em thích môn nào nhất?',g:'My favourite subject is science.',t:['math','maths','science','english','music','art','history','literature','subject','pe','it','physics'],r:'That is a wonderful subject.'},
  {q:'What do you do at break time?',v:'Giờ ra chơi em làm gì?',g:'I play badminton with my friends.',t:['play','talk','read','eat','friends','drink','run'],r:'That sounds fun!'}],
 bai:[{k:'chon',q:'I borrow books from the ____.',v:'Tôi mượn sách ở ...',lc:['library','canteen','playground'],d:0},
  {k:'nghe',doc:'Minh goes to school by bike every day.',q:'How does Minh go to school?',lc:['On foot','By bike','By bus'],d:1},
  {k:'xep',v:'Môn học yêu thích của tôi là khoa học.',ds:['My','favourite','subject','is','science']},
  {k:'chon',q:'She ____ a uniform on Mondays.',v:'Bạn ấy mặc đồng phục vào thứ Hai.',lc:['wear','wearing','wears'],d:2},
  {k:'noi',cau:'I do my homework in the evening.',v:'Tôi làm bài tập về nhà vào buổi tối.'}]},
{id:'hobby',en:'My hobbies',vi:'Sở thích',mau:'#ff9ec0',
 tu:[{e:'badminton',i:'/ˈbædmɪntən/',v:'cầu lông',h:'🏸'},{e:'swimming',i:'/ˈswɪmɪŋ/',v:'bơi lội',h:'🏊'},{e:'drawing',i:'/ˈdrɔːɪŋ/',v:'vẽ',h:'🎨'},{e:'fishing',i:'/ˈfɪʃɪŋ/',v:'câu cá',h:'🎣'},{e:'cooking',i:'/ˈkʊkɪŋ/',v:'nấu ăn',h:'🍳'},{e:'gardening',i:'/ˈɡɑːdnɪŋ/',v:'làm vườn',h:'🌱'}],
 noi:[{q:'What do you like doing in your free time?',v:'Em thích làm gì lúc rảnh?',g:'I like playing badminton.',t:['like','love','enjoy','playing','reading','swimming','drawing','watching'],r:'That is a great hobby!'},
  {q:'How often do you do it?',v:'Em làm việc đó thường xuyên không?',g:'I do it twice a week.',t:['every','day','week','once','twice','often','usually','sometimes','always','weekend'],r:'Good for you!'},
  {q:'Who do you do it with?',v:'Em làm việc đó cùng ai?',g:'I do it with my brother.',t:['with','friend','friends','brother','sister','father','mother','alone','family'],r:'It is always nice to share a hobby.'},
  {q:'Why do you like it?',v:'Vì sao em thích?',g:'Because it is fun and relaxing.',t:['because','fun','relaxing','interesting','healthy','happy','good','easy'],r:'I agree with you!'}],
 bai:[{k:'chon',q:'I enjoy ____ pictures.',v:'Tôi thích vẽ tranh.',lc:['draw','drawing','to draw'],d:1},
  {k:'nghe',doc:'My brother likes fishing at the weekend.',q:'What does my brother like?',lc:['Fishing','Swimming','Cooking'],d:0},
  {k:'xep',v:'Tôi chơi cầu lông hai lần một tuần.',ds:['I','play','badminton','twice','a week']},
  {k:'chon',q:'He is good ____ swimming.',v:'Bạn ấy bơi giỏi.',lc:['in','on','at'],d:2},
  {k:'noi',cau:'I like cooking because it is fun.',v:'Tôi thích nấu ăn vì nó vui.'}]},
{id:'food',en:'Food and drink',vi:'Món ăn, đồ uống',mau:'#ffb36b',
 tu:[{e:'rice',i:'/raɪs/',v:'cơm, gạo',h:'🍚'},{e:'noodles',i:'/ˈnuːdlz/',v:'mì, bún, phở',h:'🍜'},{e:'vegetables',i:'/ˈvedʒtəblz/',v:'rau củ',h:'🥬'},{e:'fish sauce',i:'/ˌfɪʃ ˈsɔːs/',v:'nước mắm',h:'🐟'},{e:'delicious',i:'/dɪˈlɪʃəs/',v:'ngon',h:'😋'},{e:'thirsty',i:'/ˈθɜːsti/',v:'khát nước',h:'🥤'}],
 noi:[{q:"What's your favourite food?",v:'Em thích món nào nhất?',g:'My favourite food is noodles.',t:['food','rice','noodles','pho','fish','chicken','pizza','bread','cake','like'],r:'Yum! That sounds delicious.'},
  {q:'What do you usually have for breakfast?',v:'Em thường ăn gì vào bữa sáng?',g:'I usually have bread and milk.',t:['have','eat','bread','milk','rice','noodles','egg','eggs','sticky'],r:'Breakfast gives you energy for school.'},
  {q:'Can you cook? What can you cook?',v:'Em biết nấu ăn không? Nấu được món gì?',g:'Yes, I can cook fried rice.',t:['can','cook','yes','no',"can't",'rice','eggs','soup'],r:'Maybe you can cook for me one day!'},
  {q:'What would you like to drink?',v:'Em muốn uống gì?',g:"I'd like some orange juice, please.",t:['like','water','juice','milk','tea','please','want','coconut'],r:'Good choice!'}],
 bai:[{k:'chon',q:'How ____ water do you drink every day?',v:'Mỗi ngày bạn uống bao nhiêu nước?',lc:['many','much','some'],d:1},
  {k:'nghe',doc:'I would like a bowl of noodles and some iced tea, please.',q:'What does the speaker want to drink?',lc:['Milk','Orange juice','Iced tea'],d:2},
  {k:'xep',v:'Tôi muốn một ít nước cam.',ds:['I','would','like','some','orange juice']},
  {k:'chon',q:"I'm ____. Can I have some water?",v:'Tôi khát. Cho tôi xin ít nước được không?',lc:['thirsty','hungry','sleepy'],d:0},
  {k:'noi',cau:'These noodles are delicious.',v:'Món mì này ngon quá.'}]},
{id:'light',en:'Light and mirrors',vi:'Khoa học: Ánh sáng và gương',mau:'#a9e86b',
 tu:[{e:'light ray',i:'/ˈlaɪt reɪ/',v:'tia sáng',h:'🔦'},{e:'mirror',i:'/ˈmɪrə/',v:'gương',h:'🪞'},{e:'reflect',i:'/rɪˈflekt/',v:'phản xạ',h:'↩️'},{e:'angle',i:'/ˈæŋɡl/',v:'góc',h:'📐'},{e:'image',i:'/ˈɪmɪdʒ/',v:'ảnh',h:'🖼️'},{e:'smooth',i:'/smuːð/',v:'nhẵn',h:'✨'}],
 noi:[{q:'What do you see in a mirror?',v:'Em thấy gì trong gương?',g:'I see my image in the mirror.',t:['image','face','myself','me','see'],r:'Yes! It is called an image.'},
  {q:'What happens when light hits a mirror?',v:'Khi ánh sáng gặp gương thì sao?',g:'The light reflects off the mirror.',t:['reflect','reflects','reflected','back','bounce','bounces'],r:'Exactly. The light is reflected.'},
  {q:'The angle of incidence is forty degrees. What is the angle of reflection?',v:'Góc tới bằng 40 độ. Góc phản xạ bằng bao nhiêu?',g:'It is forty degrees.',t:['forty','40','same','equal'],r:'The two angles are always equal.'},
  {q:'Where do we use mirrors in daily life?',v:'Ta dùng gương ở đâu trong cuộc sống?',g:'We use mirrors on motorbikes.',t:['motorbike','motorbikes','car','cars','bathroom','bedroom','home','house','road','shop'],r:'Good example!'}],
 bai:[{k:'chon',q:'A flat mirror ____ light.',v:'Gương phẳng phản xạ ánh sáng.',lc:['reflects','eats','makes'],d:0},
  {k:'nghe',doc:'The candle is thirty centimetres from the mirror.',q:'How far is the candle from the mirror?',lc:['13 cm','30 cm','40 cm'],d:1},
  {k:'xep',v:'Góc phản xạ bằng góc tới.',ds:['The angle of reflection','equals','the angle of incidence']},
  {k:'chon',q:'The image in a flat mirror is ____ the object.',v:'Ảnh qua gương phẳng lớn bằng vật.',lc:['bigger than','smaller than','the same size as'],d:2},
  {k:'noi',cau:'Light travels in a straight line.',v:'Ánh sáng truyền theo đường thẳng.'}]}
];
/* Lỗi học sinh Việt Nam hay gặp: cô nhắc lại câu đúng. m = mẫu tìm, s = câu thay */
const SUA=[
 {m:/\bi (?:very|so|very much) (like|love)\b/i,s:(a,b)=>'I really '+b.toLowerCase()},
 {m:/\bi am (like|love|play|go|live)\b/i,s:(a,b)=>'I '+b.toLowerCase()},
 {m:/\bi (really )?(like|love|enjoy) (play|swim|read|cook|draw|watch|listen|sing|dance|run)\b/i,s:(a,r,b,c)=>`I ${r?'really ':''}${b.toLowerCase()} ${({swim:'swimming',run:'running',dance:'dancing'})[c.toLowerCase()]||c.toLowerCase()+'ing'}`},
 {m:/\bi have (\w+) years? old\b/i,s:(a,b)=>`I am ${b} years old`},
 {m:/\bi am (\w+) year old\b/i,s:(a,b)=>`I am ${b} years old`},
 {m:/(?<!\b(?:does|did|can|will|should|and|or) )\b(he|she) (like|go|play|live|eat|have)\b/i,s:(a,b,c)=>`${b.toLowerCase()} ${({go:'goes',have:'has'})[c.toLowerCase()]||c.toLowerCase()+'s'}`},
 {m:/\bmy family have\b/i,s:()=>'my family has'},
 {m:/\bi go school\b/i,s:()=>'I go to school'},
 {m:/\bgo to school by (foot|walk|walking)\b/i,s:()=>'go to school on foot'}
];
/* áp dụng lần lượt mọi quy tắc; trả về null nếu câu không có lỗi quen thuộc */
function suaCau(s){let r=s;for(const q of SUA)r=r.replace(q.m,q.s);return r===s?null:r.replace(/^./,c=>c.toUpperCase())}
const tuCau=s=>s.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(Boolean);
/* tỉ lệ từ nói đúng thứ tự so với câu mẫu (không phải điểm phát âm) */
function khopCau(mau,noi){const a=tuCau(mau),b=tuCau(noi);const d=Array(b.length+1).fill(0);for(const x of a){let p=0;for(let j=1;j<=b.length;j++){const q=d[j];d[j]=x===b[j-1]?p+1:Math.max(d[j],d[j-1]);p=q}}return a.length?d[b.length]/a.length:0}
function chamBai(b,v){if(b.k==='chon'||b.k==='nghe')return v===b.d;if(b.k==='xep')return String(v)===b.ds.join(' ');return khopCau(b.cau,String(v||''))>=.7}
const CO={ten:'Miss Sen',may:'wss://broker.emqx.io:8084/mqtt',goc:'cogiaosen/v1/'};
