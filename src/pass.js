// «Перевал» — the challenge that closes each camp. 12 questions, pass mark 80% (10 of 12).
// k:'c' — choose the answer; k:'e' — tap the wrong part of the sentence; k:'t' — choose the right translation.
// t — topic id, used to suggest what to review.

const PASS_MARK = 0.8;
const PASSES = {
 a1:[
  {k:'c',t:'a1-be',p:'She ___ a teacher.',o:['is','am','are'],a:0,w:'he / she / it — <i>is</i>.'},
  {k:'c',t:'a1-ps',p:'___ you like pizza?',o:['Do','Does','Are'],a:0,w:'Вопрос в Present Simple с you — <i>Do</i>.'},
  {k:'e',t:'a1-ps',parts:['He','like','football.'],a:1,fix:'likes',w:'he / she / it в Present Simple — окончание <i>-s</i>.'},
  {k:'c',t:'a1-there',p:'There ___ two cats in the garden.',o:['are','is','am'],a:0,w:'Много предметов — <i>There are</i>.'},
  {k:'c',t:'a1-a',p:'I have ___ apple.',o:['an','a','the'],a:0,w:'Перед гласным звуком — <i>an</i>.'},
  {k:'e',t:'a1-plural',parts:['I','have','three','childs.'],a:3,fix:'children',w:'<i>child</i> → <i>children</i>, исключение.'},
  {k:'c',t:'a1-poss',p:'This is ___ book. (книга Тома)',o:['Tom’s','Toms','Tom'],a:0,w:'Притяжательный <i>’s</i>.'},
  {k:'t',t:'a1-can',ru:'Я умею плавать.',o:['I can swim.','I can to swim.','I am can swim.'],a:0,w:'После <i>can</i> — глагол без <i>to</i>.'},
  {k:'c',t:'a1-imp',p:'___ the window, please.',o:['Open','Opens','To open'],a:0,w:'Просьба — глагол в начальной форме.'},
  {k:'c',t:'a1-this',p:'___ are my keys. (рядом со мной)',o:['These','This','That'],a:0,w:'Рядом и много — <i>these</i>.'},
  {k:'t',t:'a1-prep',ru:'Кот под столом.',o:['The cat is under the table.','The cat under the table.','The cat is on the table.'],a:0,w:'Нужен глагол <i>is</i>; «под» — <i>under</i>.'},
  {k:'c',t:'a1-qw',p:'___ do you live? — In Kazan.',o:['Where','What','Who'],a:0,w:'Место — <i>Where</i>.'}
 ],
 a2:[
  {k:'c',t:'a2-pc',p:'Look! It ___.',o:['is snowing','snows','snowed'],a:0,w:'Прямо сейчас — Present Continuous.'},
  {k:'e',t:'a2-past',parts:['We','goed','to the cinema','yesterday.'],a:1,fix:'went',w:'<i>go</i> — неправильный глагол: <i>went</i>.'},
  {k:'c',t:'a2-pastc',p:'I ___ TV when you called.',o:['was watching','watched','am watching'],a:0,w:'Процесс в прошлом, который прервали.'},
  {k:'t',t:'a2-goingto',ru:'Я собираюсь купить машину.',o:['I’m going to buy a car.','I’m going buy a car.','I go to buy a car.'],a:0,w:'<i>be going to</i> + V.'},
  {k:'c',t:'a2-will',p:'I think it ___ rain tomorrow.',o:['will','is','does'],a:0,w:'Прогноз-мнение — <i>will</i>.'},
  {k:'c',t:'a2-ppintro',p:'Have you ever ___ to Paris?',o:['been','went','go'],a:0,w:'Present Perfect: have + V3 (<i>been</i>).'},
  {k:'e',t:'a2-comp',parts:['My sister','is','more tall','than me.'],a:2,fix:'taller',w:'Короткие прилагательные — <i>-er</i>.'},
  {k:'c',t:'a2-count',p:'How ___ water do you drink a day?',o:['much','many','lot'],a:0,w:'Вода неисчисляемая — <i>much</i>.'},
  {k:'c',t:'a2-freq',p:'She ___ late.',o:['is never','never is','never'],a:0,w:'С глаголом <i>be</i> наречие частоты стоит после него.'},
  {k:'c',t:'a2-must',p:'You ___ wear a seatbelt. It’s the law.',o:['have to','don’t have to','can'],a:0,w:'Правило, обязанность — <i>have to</i>.'},
  {k:'e',t:'a2-objpr',parts:['Can','you','help','I?'],a:3,fix:'me',w:'После глагола — объектное местоимение <i>me</i>.'},
  {k:'t',t:'a2-preptime',ru:'Встретимся в понедельник в пять.',o:['See you on Monday at five.','See you in Monday at five.','See you at Monday in five.'],a:0,w:'Дни — <i>on</i>, время — <i>at</i>.'}
 ],
 b1:[
  {k:'c',t:'b1-ppps',p:'I ___ him since we were at school.',o:['have known','know','knew'],a:0,w:'<i>Since</i> + до сих пор — Present Perfect.'},
  {k:'c',t:'b1-ppc',p:'I’m tired because I ___ all day.',o:['have been working','worked','am working'],a:0,w:'Длительно, до сих пор, видны следы.'},
  {k:'e',t:'b1-1cond',parts:['If','it will rain,','we’ll stay','at home.'],a:1,fix:'it rains',w:'После <i>if</i> не ставим <i>will</i>.'},
  {k:'t',t:'b1-2cond',ru:'Если бы я был тобой, я бы ей позвонил.',o:['If I were you, I’d call her.','If I am you, I’ll call her.','If I were you, I called her.'],a:0,w:'If + Past Simple, would + V.'},
  {k:'c',t:'b1-pastperf',p:'When I got home, my family ___ dinner.',o:['had already had','has already had','already have'],a:0,w:'Поужинали раньше, чем я пришла.'},
  {k:'c',t:'b1-usedto',p:'I ___ smoke, but I quit.',o:['used to','use to','was used to'],a:0,w:'Прошлая привычка — <i>used to</i>.'},
  {k:'e',t:'b1-passive',parts:['The museum','was','build','in 1850.'],a:2,fix:'built',w:'В пассиве — третья форма: <i>built</i>.'},
  {k:'c',t:'b1-rel',p:'That’s the woman ___ helped me.',o:['who','which','whose'],a:0,w:'Человек — <i>who</i>.'},
  {k:'c',t:'b1-modals',p:'You ___ come if you don’t want to.',o:['don’t have to','mustn’t','shouldn’t to'],a:0,w:'Не обязательно — <i>don’t have to</i>.'},
  {k:'c',t:'b1-gerinf',p:'I enjoy ___ new places.',o:['visiting','to visit','visit'],a:0,w:'<i>enjoy</i> + -ing.'},
  {k:'t',t:'b1-reported',ru:'Она сказала, что устала.',o:['She said she was tired.','She said me she was tired.','She told she was tired.'],a:0,w:'<i>said</i> без «кому», время сдвигается: is → was.'},
  {k:'c',t:'b1-future',p:'What ___ this weekend? — We’re visiting my parents.',o:['are you doing','do you do','will you doing'],a:0,w:'Договорённость — Present Continuous.'}
 ],
 b2:[
  {k:'c',t:'b2-3cond',p:'If I had known, I ___ you.',o:['would have told','would tell','had told'],a:0,w:'Нереальное прошлое: would have + V3.'},
  {k:'c',t:'b2-wish',p:'I wish I ___ to the party last night.',o:['had gone','went','would go'],a:0,w:'Сожаление о прошлом — Past Perfect.'},
  {k:'e',t:'b2-deduction',parts:['She','mustn’t be','at home —','the lights are off.'],a:1,fix:'can’t be',w:'«Наверняка нет» — <i>can’t</i>, не <i>mustn’t</i>.'},
  {k:'c',t:'b2-passive',p:'The results ___ next week.',o:['will be announced','will announce','are announcing'],a:0,w:'Пассив в будущем: will be + V3.'},
  {k:'t',t:'b2-reported',ru:'Он спросил, где я живу.',o:['He asked where I lived.','He asked where did I live.','He asked me where do I live.'],a:0,w:'Прямой порядок слов, без <i>did</i>.'},
  {k:'e',t:'b2-nondef',parts:['My father,','that','is a doctor,','works in Moscow.'],a:1,fix:'who',w:'После запятой <i>that</i> нельзя — <i>who</i>.'},
  {k:'c',t:'b2-future',p:'By next June, I ___ here for ten years.',o:['will have worked','will work','will be working'],a:0,w:'<i>By</i> + момент — Future Perfect.'},
  {k:'c',t:'b2-narr',p:'I ___ for an hour when the bus finally came.',o:['had been waiting','was waiting','have waited'],a:0,w:'Длительно до момента в прошлом.'},
  {k:'c',t:'b2-usedto',p:'I’m not used to ___ so early.',o:['getting up','get up','got up'],a:0,w:'<i>be used to</i> + -ing.'},
  {k:'e',t:'b2-articles',parts:['The life','is','too short','to worry.'],a:0,fix:'Life',w:'Абстракция в общем смысле — без артикля.'},
  {k:'c',t:'b2-contrast',p:'___ the rain, we went for a walk.',o:['Despite','Although','However'],a:0,w:'Дальше существительное — <i>despite</i>.'},
  {k:'t',t:'b2-causative',ru:'Мне нужно подстричься (в парикмахерской).',o:['I need to have my hair cut.','I need to cut my hair by someone.','I need to have cut my hair.'],a:0,w:'have + предмет + V3.'}
 ],
 c1:[
  {k:'c',t:'c1-inversion',p:'Never ___ such a beautiful view.',o:['have I seen','I have seen','I saw'],a:0,w:'После <i>Never</i> в начале — инверсия.'},
  {k:'c',t:'c1-cleft',p:'___ I need is a long holiday.',o:['What','That','Which'],a:0,w:'Cleft sentence: <i>What I need is…</i>'},
  {k:'t',t:'c1-imppass',ru:'Говорят, что он очень богат.',o:['He is said to be very rich.','He is said being very rich.','It says he is very rich.'],a:0,w:'Безличный пассив: be said + to V.'},
  {k:'c',t:'c1-participle',p:'___ the report, she sent it to her boss.',o:['Having finished','Finished','Having finish'],a:0,w:'Действие до другого — <i>Having</i> + V3.'},
  {k:'e',t:'c1-modals',parts:['You','needn’t have','bring','a gift — but thank you!'],a:2,fix:'brought',w:'<i>needn’t have</i> + V3.'},
  {k:'c',t:'c1-hypo',p:'It’s high time we ___ home.',o:['went','go','will go'],a:0,w:'<i>It’s time</i> + Past Simple.'},
  {k:'c',t:'c1-ellipsis',p:'I love jazz. — So ___ I.',o:['do','am','have'],a:0,w:'Повторяем вспомогательный глагол: <i>So do I</i>.'},
  {k:'c',t:'c1-emphasis',p:'I ___ like your new haircut!',o:['do','am','does'],a:0,w:'Усиление: <i>do</i> + V.'},
  {k:'c',t:'c1-subj',p:'The doctor recommended that he ___ more.',o:['rest','rests','rested'],a:0,w:'Сослагательное: глагол без окончаний.'},
  {k:'e',t:'c1-inversion',parts:['Not only','she is','clever,','but she is also kind.'],a:1,fix:'is she',w:'После <i>Not only</i> — инверсия.'},
  {k:'t',t:'c1-cleft',ru:'Это Том разбил окно.',o:['It was Tom who broke the window.','It was Tom which broke the window.','Tom it was who the window broke.'],a:0,w:'<i>It was … who …</i>'},
  {k:'c',t:'c1-hypo',p:'He acts as if he ___ the boss.',o:['were','is being','be'],a:0,w:'Нереальное сравнение — <i>as if</i> + were.'}
 ],
 c2:[
  {k:'c',t:'c2-fronting',p:'Little ___ that their lives were about to change.',o:['did they know','they knew','they did know'],a:0,w:'<i>Little</i> в начале — инверсия.'},
  {k:'c',t:'c2-fronting',p:'So exhausted ___ that she fell asleep at once.',o:['was she','she was','she were'],a:0,w:'<i>So + adj</i> в начале — инверсия.'},
  {k:'c',t:'c2-nominal',p:'Выберите более академичный вариант:',o:['The decision to close the factory provoked protests.','They decided to close the factory and people protested.'],a:0,w:'Номинализация: действие превращается в существительное.'},
  {k:'c',t:'c2-hedging',p:'It ___ that the data were incomplete.',o:['would appear','appears to being','is appearing'],a:0,w:'Осторожная формулировка — <i>it would appear that</i>.'},
  {k:'c',t:'c2-discourse',p:'___, the plan has its weaknesses.',o:['Admittedly','Admitting','Admitted'],a:0,w:'Маркер уступки — <i>Admittedly</i>.'},
  {k:'c',t:'c2-discourse',p:'Be that as it ___, we must decide today.',o:['may','might','can'],a:0,w:'Устойчивое выражение — <i>be that as it may</i>.'},
  {k:'c',t:'c2-register',p:'Какой вариант самый формальный?',o:['We regret to inform you that…','Sorry, but…','Bad news:'],a:0,w:'Официальный регистр письма.'},
  {k:'c',t:'c2-verbpatterns',p:'She objected to ___ like a child.',o:['being treated','be treated','treat'],a:0,w:'<i>object to</i> + -ing (здесь пассивный герундий).'},
  {k:'e',t:'c2-fronting',parts:['Hardly','I had','arrived','when the phone rang.'],a:1,fix:'had I',w:'После <i>Hardly</i> — инверсия.'},
  {k:'c',t:'c2-nominal',p:'There is a growing body of evidence ___ the theory.',o:['to support','supporting to','for supporting of'],a:0,w:'<i>evidence to support</i> — устойчивая модель.'},
  {k:'c',t:'c2-verbpatterns',p:'I’d sooner you ___ tell anyone.',o:['didn’t','don’t','won’t'],a:0,w:'<i>I’d sooner / rather you</i> + Past Simple.'},
  {k:'t',t:'c2-discourse',ru:'Как бы то ни было, мы продолжим.',o:['Be that as it may, we will continue.','Be it as it may be, we continue.','As it may be, we will be continued.'],a:0,w:'<i>Be that as it may</i> — «как бы то ни было».'}
 ]
};
