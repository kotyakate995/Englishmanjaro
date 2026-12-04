// A2 lessons, part 1.
// q: {p, o, a, w} — choose; {p, gap, w} — type the answer.
const A2_LESSONS_A = {
 'a2-pc': {
  rule: `<p><b>Present Continuous</b> (настоящее длительное) — действие <b>в процессе</b>: оно идёт прямо сейчас, в момент речи, или в этот период жизни, временно. По-русски — «сейчас делаю», «в эти дни делаю».</p>
<h5>Когда используем</h5>
<ul>
<li>прямо сейчас: <i>I<b>’m cooking</b> dinner. Look! It<b>’s snowing</b>.</i></li>
<li>временная ситуация, «в эти дни»: <i>I<b>’m reading</b> a great book this week. She<b>’s living</b> with her parents at the moment.</i></li>
<li>изменения: <i>Prices <b>are going</b> up. Your English <b>is getting</b> better.</i></li>
<li>договорённость на ближайшее будущее: <i>We<b>’re meeting</b> Anna tomorrow.</i></li>
</ul>
<h5>Утверждение</h5>
<span class="formula">am / is / are + глагол-ing</span>
<div class="tbl"><table><tr><th>Кто</th><th>Полная форма</th><th>Сокращение</th></tr>
<tr><td>I</td><td><i>I am working</i></td><td><i>I’m working</i></td></tr>
<tr><td>you</td><td><i>you are working</i></td><td><i>you’re working</i></td></tr>
<tr><td>he</td><td><i>he is working</i></td><td><i>he’s working</i></td></tr>
<tr><td>she</td><td><i>she is working</i></td><td><i>she’s working</i></td></tr>
<tr><td>it</td><td><i>it is working</i></td><td><i>it’s working</i></td></tr>
<tr><td>we</td><td><i>we are working</i></td><td><i>we’re working</i></td></tr>
<tr><td>they</td><td><i>they are working</i></td><td><i>they’re working</i></td></tr></table></div>
<p><b>Как добавить -ing:</b></p>
<ul>
<li>обычно просто <b>-ing</b>: <i>read → reading, play → playing</i></li>
<li>немая <i>e</i> на конце уходит: <i>make → making, write → writing</i> (но <i>see → seeing</i>)</li>
<li>короткий ударный слог «согласная + гласная + согласная» — согласная удваивается: <i>sit → sitting, run → running, swim → swimming</i></li>
<li><i>-ie</i> → <b>-ying</b>: <i>lie → lying, die → dying</i></li>
</ul>
<h5>Отрицание</h5>
<span class="formula">am not / isn’t / aren’t + глагол-ing</span>
<p><i>I<b>’m not</b> working. He <b>isn’t</b> listening. They <b>aren’t</b> sleeping.</i></p>
<h5>Вопрос и краткие ответы</h5>
<span class="formula">Am / Is / Are + кто + глагол-ing?</span>
<div class="tbl"><table><tr><th>Вопрос</th><th>Да</th><th>Нет</th></tr>
<tr><td><i>Am I…?</i></td><td><i>Yes, you are.</i></td><td><i>No, you aren’t.</i></td></tr>
<tr><td><i>Are you…?</i></td><td><i>Yes, I am.</i></td><td><i>No, I’m not.</i></td></tr>
<tr><td><i>Is he…?</i></td><td><i>Yes, he is.</i></td><td><i>No, he isn’t.</i></td></tr>
<tr><td><i>Is she…?</i></td><td><i>Yes, she is.</i></td><td><i>No, she isn’t.</i></td></tr>
<tr><td><i>Is it…?</i></td><td><i>Yes, it is.</i></td><td><i>No, it isn’t.</i></td></tr>
<tr><td><i>Are we…?</i></td><td><i>Yes, we are.</i></td><td><i>No, we aren’t.</i></td></tr>
<tr><td><i>Are they…?</i></td><td><i>Yes, they are.</i></td><td><i>No, they aren’t.</i></td></tr></table></div>
<p>В кратком «да» не сокращаем: <i>Yes, I am</i> (не <s>Yes, I’m</s>). Вопросительное слово — в начале: <i>What <b>are</b> you <b>doing</b>? Where <b>is</b> she <b>going</b>?</i></p>
<h5>Слова-подсказки</h5>
<p><i>now, right now, at the moment, today, this week / month, these days, Look! Listen!</i></p>
<div class="note"><p><b>Частая ошибка</b> — забыть <i>am / is / are</i>: <s>I working</s> → <i>I<b>’m</b> working</i>. И помните: глаголы состояния (<i>know, like, want</i>) в Continuous почти не бывают — об этом тема Stative verbs.</p></div>`,
  ex: [['I’m working from home this week.', 'На этой неделе я работаю из дома.'], ['Listen! Someone is knocking at the door.', 'Слушай! Кто-то стучит в дверь.'], ['Are you waiting for the bus? — No, I’m not.', 'Вы ждёте автобус? — Нет.'], ['Your English is getting better and better.', 'Твой английский становится всё лучше.']],
  q: [
   { p: 'Be quiet, please. The baby ___.', o: ['sleeps', 'is sleeping', 'sleeping'], a: 1, w: 'Ребёнок спит прямо сейчас — <i>is sleeping</i>; без <i>is</i> нельзя.' },
   { p: 'We ___ a new flat at the moment.', o: ['are looking for', 'look for', 'are look for'], a: 0, w: '<i>At the moment</i> — Present Continuous: <i>are</i> + V-ing.' },
   { p: '___ she driving to work today?', o: ['Does', 'Is', 'Are'], a: 1, w: 'Вопрос в Present Continuous: <i>is</i> + she + V-ing.' },
   { p: '— Are you listening to me? — Yes, I ___.', o: ['am', '’m', 'do'], a: 0, w: 'В кратком «да» не сокращаем: <i>Yes, I am.</i>' },
   { p: 'Look! It ___ (start) to rain.', gap: ['’s starting', "'s starting", 'is starting'], w: '<i>Look!</i> — действие сейчас: <i>is starting</i>.' },
   { p: 'The children ___ (swim) in the lake right now.', gap: ['are swimming', '’re swimming', "'re swimming"], w: '<i>They</i> — <i>are</i>; в <i>swim</i> согласная удваивается: <i>swimming</i>.' }
  ]
 },
 'a2-pcvsps': {
  rule: `<p>В английском два настоящих времени, и выбор зависит от того, <b>как</b> мы смотрим на действие: как на регулярное и постоянное (<b>Present Simple</b>) или как на идущее сейчас и временное (<b>Present Continuous</b>). В русском разницы нет: «я работаю» — и то и другое.</p>
<h5>Сравним</h5>
<div class="tbl"><table><tr><th>Present Simple</th><th>Present Continuous</th></tr>
<tr><td>привычка: <i>I <b>walk</b> to work every day.</i></td><td>прямо сейчас: <i>I<b>’m walking</b> to work now.</i></td></tr>
<tr><td>постоянно: <i>He <b>lives</b> in Kazan.</i></td><td>временно: <i>He<b>’s living</b> with friends this month.</i></td></tr>
<tr><td>факт: <i>Water <b>boils</b> at 100 degrees.</i></td><td>процесс: <i>Look, the water <b>is boiling</b>.</i></td></tr>
<tr><td>расписание: <i>The film <b>starts</b> at 7.</i></td><td>договорённость: <i>I<b>’m meeting</b> Tom at 7.</i></td></tr></table></div>
<h5>Формы рядом</h5>
<div class="tbl"><table><tr><th></th><th>Present Simple</th><th>Present Continuous</th></tr>
<tr><td>утверждение</td><td><i>She works.</i></td><td><i>She’s working.</i></td></tr>
<tr><td>отрицание</td><td><i>She doesn’t work.</i></td><td><i>She isn’t working.</i></td></tr>
<tr><td>вопрос</td><td><i>Does she work?</i></td><td><i>Is she working?</i></td></tr>
<tr><td>краткий ответ</td><td><i>Yes, she does. / No, she doesn’t.</i></td><td><i>Yes, she is. / No, she isn’t.</i></td></tr></table></div>
<h5>Слова-подсказки</h5>
<ul>
<li>Simple: <i>always, usually, often, sometimes, never, every day, on Mondays, once a week</i></li>
<li>Continuous: <i>now, right now, at the moment, today, this week, these days, Look! Listen!</i></li>
</ul>
<h5>Частые ошибки</h5>
<ul>
<li>Смешивают помощников: <s>Are you work?</s> <s>Do you working?</s> → <i>Do you work? / Are you working?</i></li>
<li><i>What do you do?</i> — «Кем ты работаешь?», а <i>What are you doing?</i> — «Что ты сейчас делаешь?»</li>
<li>Глаголы состояния (<i>know, want, like, need</i>) остаются в Simple даже «сейчас»: <i>I <b>want</b> a coffee now</i> (не <s>I’m wanting</s>).</li>
</ul>
<div class="note"><p><b>Как выбрать:</b> спросите себя — это «вообще, обычно» или «сейчас, в эти дни»? Первое — Simple, второе — Continuous.</p></div>`,
  ex: [['I usually take the bus, but today I’m walking.', 'Обычно я езжу на автобусе, но сегодня иду пешком.'], ['What do you do? — I’m a nurse.', 'Чем вы занимаетесь (кем работаете)? — Я медсестра.'], ['What are you doing? — I’m cooking dinner.', 'Что ты делаешь? — Готовлю ужин.'], ['He lives in Kazan, but this month he’s staying with friends in Moscow.', 'Он живёт в Казани, но в этом месяце гостит у друзей в Москве.']],
  q: [
   { p: 'My husband ___ football every Saturday.', o: ['plays', 'is playing', 'play'], a: 0, w: '<i>Every Saturday</i> — регулярное действие, Present Simple с -s.' },
   { p: 'Sorry, I can’t talk now. I ___ my car.', o: ['drive', 'am driving', 'drives'], a: 1, w: 'Веду машину прямо сейчас — Present Continuous.' },
   { p: 'Water ___ at 100 degrees.', o: ['is boiling', 'boils', 'boil'], a: 1, w: 'Научный факт, верный всегда, — Present Simple.' },
   { p: '— What ___ you ___? — I’m a teacher.', o: ['are … doing', 'do … do', 'does … do'], a: 1, w: 'Вопрос о профессии — Present Simple: <i>What do you do?</i>' },
   { p: 'She usually works in Moscow, but this month she ___ (work) in Kazan.', gap: ['’s working', "'s working", 'is working'], w: '<i>This month</i> — временная ситуация: <i>is working</i>.' }
  ]
 },
 'a2-stative': {
  rule: `<p><b>Глаголы состояния</b> (stative verbs) называют не действие, а <b>состояние</b>: что мы думаем, знаем, чувствуем, хотим, чем владеем. Состояние не «идёт» как процесс, поэтому такие глаголы обычно <b>не бывают в Continuous</b> — даже когда речь о «прямо сейчас».</p>
<h5>Основные группы</h5>
<ul>
<li>мысли и знания: <i>know, understand, believe, remember, forget, mean, think</i> («считать, полагать»)</li>
<li>чувства и желания: <i>like, love, hate, prefer, want, need</i></li>
<li>владение: <i>have</i> («иметь»), <i>own, belong</i></li>
<li>чувства-восприятие: <i>see, hear, smell, taste</i> («пахнет, на вкус»)</li>
<li>описание и свойства: <i>be, seem, cost, contain</i></li>
</ul>
<h5>Как правильно</h5>
<p><i>I <b>know</b> the answer.</i> (не <s>I’m knowing</s>) · <i>Do you <b>understand</b> me?</i> (не <s>Are you understanding</s>) · <i>This bag <b>costs</b> 50 dollars.</i> · <i>I <b>don’t want</b> to go now.</i></p>
<h5>Один глагол — два значения</h5>
<p>Некоторые глаголы бывают и состоянием, и действием. В значении действия они спокойно идут в Continuous:</p>
<div class="tbl"><table><tr><th>Состояние — Simple</th><th>Действие — Continuous</th></tr>
<tr><td><i>I <b>have</b> a car.</i> — у меня есть</td><td><i>I<b>’m having</b> lunch.</i> — обедаю</td></tr>
<tr><td><i>I <b>think</b> it’s a good idea.</i> — считаю</td><td><i>I<b>’m thinking</b> about it.</i> — обдумываю</td></tr>
<tr><td><i>The soup <b>tastes</b> great.</i> — на вкус</td><td><i>She<b>’s tasting</b> the soup.</i> — пробует</td></tr>
<tr><td><i>I <b>see</b> a bird.</i> — вижу</td><td><i>I<b>’m seeing</b> the doctor today.</i> — иду на приём</td></tr></table></div>
<h5>Частые ошибки</h5>
<ul>
<li><s>I’m needing help.</s> → <i>I <b>need</b> help.</i></li>
<li><s>She’s having a dog.</s> → <i>She <b>has</b> a dog.</i></li>
<li><s>Are you liking it?</s> → <i>Do you <b>like</b> it?</i></li>
<li><s>I’m not believing you.</s> → <i>I <b>don’t believe</b> you.</i></li>
</ul>
<div class="note"><p><b>Проверка:</b> можно ли сказать «я в процессе этого»? «Я в процессе обеда» — да: <i>I’m having lunch</i>. «Я в процессе знания» — нет, значит <i>I know</i>.</p></div>`,
  ex: [['I don’t understand this word.', 'Я не понимаю это слово.'], ['This bag belongs to my sister.', 'Эта сумка принадлежит моей сестре.'], ['We’re having breakfast, but I don’t want any eggs.', 'Мы завтракаем, но я не хочу яиц.'], ['I think you’re right, but I’m still thinking about it.', 'Я думаю, ты прав, но я ещё обдумываю это.']],
  q: [
   { p: 'I ___ a new laptop for work.', o: ['need', 'am needing', 'needing'], a: 0, w: '<i>Need</i> — глагол состояния, только Present Simple.' },
   { p: '___ you ___ my phone number?', o: ['Are … remembering', 'Do … remember', 'Is … remember'], a: 1, w: '<i>Remember</i> — глагол состояния: вопрос с <i>do</i>.' },
   { p: 'Can I call you back? We ___ dinner.', o: ['have', 'are having', 'has'], a: 1, w: '<i>Have dinner</i> — действие, а не владение, поэтому Continuous.' },
   { p: 'I ___ you’re right.', o: ['think', 'am thinking', 'thinking'], a: 0, w: '<i>Think</i> = «считаю, полагаю» — состояние, Present Simple.' },
   { p: 'She ___ (not / know) his address.', gap: ['doesn’t know', "doesn't know", 'does not know'], w: '<i>Know</i> не бывает в Continuous: <i>doesn’t know</i>.' }
  ]
 },
 'a2-past': {
  rule: `<p><b>Past Simple</b> (простое прошедшее) — действие <b>произошло и закончилось</b> в прошлом: вчера, в прошлом году, два дня назад. Форма глагола одна для всех лиц: <i>I / she / they <b>worked</b></i>.</p>
<h5>Когда используем</h5>
<ul>
<li>законченное действие в прошлом: <i>I <b>called</b> my mum yesterday.</i></li>
<li>цепочка событий, рассказ: <i>He <b>got</b> up, <b>had</b> breakfast and <b>left</b>.</i></li>
<li>привычка или состояние в прошлом, которых уже нет: <i>As a child, I <b>played</b> the piano. She <b>lived</b> in Kazan for ten years.</i></li>
</ul>
<h5>Правильные глаголы: + -ed</h5>
<ul>
<li>обычно <b>-ed</b>: <i>work → worked, play → played</i>; на <i>-e</i> — только <b>-d</b>: <i>live → lived</i></li>
<li>согласная + <i>y</i> → <b>-ied</b>: <i>study → studied</i>; но <i>stay → stayed</i></li>
<li>короткий ударный слог «согласная + гласная + согласная» — удваиваем: <i>stop → stopped, plan → planned</i></li>
</ul>
<p><b>Произношение -ed:</b> [t] после глухих звуков (<i>worked, stopped, watched</i>), [d] после звонких и гласных (<i>lived, played, called</i>), [ɪd] только после t и d (<i>wanted, needed, visited</i>).</p>
<h5>Неправильные глаголы</h5>
<p>Их вторую форму (V2) учим наизусть. Самые частые: <i>be → was / were, have → had, do → did, go → went, get → got, make → made, take → took, come → came, see → saw, say → said, buy → bought, eat → ate, give → gave, know → knew, leave → left, meet → met, think → thought, write → wrote, find → found</i>.</p>
<h5>Отрицание и вопрос: did</h5>
<span class="formula">кто + didn’t + глагол · Did + кто + глагол?</span>
<p>После <i>did / didn’t</i> глагол в <b>начальной форме</b> — прошедшее время уже показал <i>did</i>: <i>I <b>didn’t go</b></i> (не <s>didn’t went</s>), <i><b>Did</b> you <b>see</b> it?</i> (не <s>Did you saw</s>). Полная форма — <i>did not</i>.</p>
<p>Вопросительное слово — перед <i>did</i>: <i><b>Where</b> did you go? <b>What</b> did she say? <b>When</b> did they arrive? <b>Why</b> did he leave? <b>How</b> did you get there?</i></p>
<h5>Краткие ответы</h5>
<div class="tbl"><table><tr><th>Вопрос</th><th>Да</th><th>Нет</th></tr>
<tr><td><i>Did I…?</i></td><td><i>Yes, you did.</i></td><td><i>No, you didn’t.</i></td></tr>
<tr><td><i>Did you…?</i></td><td><i>Yes, I did.</i></td><td><i>No, I didn’t.</i></td></tr>
<tr><td><i>Did he…?</i></td><td><i>Yes, he did.</i></td><td><i>No, he didn’t.</i></td></tr>
<tr><td><i>Did she…?</i></td><td><i>Yes, she did.</i></td><td><i>No, she didn’t.</i></td></tr>
<tr><td><i>Did it…?</i></td><td><i>Yes, it did.</i></td><td><i>No, it didn’t.</i></td></tr>
<tr><td><i>Did we…?</i></td><td><i>Yes, we did.</i></td><td><i>No, we didn’t.</i></td></tr>
<tr><td><i>Did they…?</i></td><td><i>Yes, they did.</i></td><td><i>No, they didn’t.</i></td></tr></table></div>
<h5>Was / were — без did</h5>
<p><i>I / he / she / it <b>was</b>, you / we / they <b>were</b></i>. С ними <i>did</i> не нужен: <i>I <b>wasn’t</b> at home. <b>Were</b> you tired? — Yes, I was.</i> (не <s>Did you be tired?</s>)</p>
<h5>Слова-подсказки</h5>
<p><i>yesterday, last night / week / year, two days ago, in 2020, in May, when I was a child, then, after that</i>.</p>
<div class="note"><p><b>Главное правило:</b> прошедшее время показываем <b>один раз</b>. В утверждении — формой глагола (<i>went</i>), в вопросе и отрицании — словом <i>did</i>, а глагол остаётся начальным (<i>go</i>).</p></div>`,
  ex: [['We visited my parents last weekend.', 'В прошлые выходные мы навестили моих родителей.'], ['I bought a new phone two days ago.', 'Я купил новый телефон два дня назад.'], ['We didn’t have time for breakfast.', 'У нас не было времени на завтрак.'], ['Did you sleep well? — Yes, I did.', 'Ты хорошо спал? — Да.'], ['Where did you buy this jacket?', 'Где ты купила эту куртку?']],
  q: [
   { p: 'She ___ to Spain last summer.', o: ['go', 'went', 'goed'], a: 1, w: '<i>Go</i> — неправильный глагол: <i>went</i>.' },
   { p: 'Did you ___ your keys?', o: ['found', 'find', 'finding'], a: 1, w: 'После <i>did</i> — начальная форма глагола: <i>find</i>.' },
   { p: 'He ___ to the party last night.', o: ['didn’t come', 'didn’t came', 'not came'], a: 0, w: 'Отрицание: <i>didn’t</i> + начальная форма.' },
   { p: 'What time ___ the train leave yesterday?', o: ['was', 'did', 'does'], a: 1, w: 'Вопрос о прошлом с обычным глаголом — <i>did</i>.' },
   { p: 'We ___ (stop) at a small café on the way.', gap: ['stopped'], w: 'Короткий глагол на согласную: <i>stop → stopped</i>, согласная удваивается.' },
   { p: '— Did they enjoy the trip? — No, they ___.', gap: ['didn’t', "didn't", 'did not'], w: 'Краткий отрицательный ответ: <i>No, they didn’t.</i>' }
  ]
 },
 'a2-subjq': {
  rule: `<p>Вопрос с <i>Who</i> («кто / кого / кому») или <i>What</i> («что») может спрашивать о двух разных вещах: о <b>подлежащем</b> — кто или что совершает действие, или о <b>дополнении</b> — на кого или на что действие направлено. Строятся такие вопросы по-разному.</p>
<h5>Вопрос к подлежащему</h5>
<span class="formula">Who / What + глагол (без do / does / did)</span>
<p><i>Who</i> встаёт на место подлежащего, порядок слов как в утверждении: <i><b>Anna</b> called me.</i> → <i><b>Who called</b> you?</i> — Кто тебе звонил?</p>
<ul>
<li>в настоящем глагол с <b>-s</b>, как после he: <i>Who <b>lives</b> here? What <b>happens</b> next?</i> — даже если ответ во множественном числе.</li>
<li>в прошедшем — обычная форма V2: <i>Who <b>broke</b> the cup? What <b>happened</b>?</i></li>
<li>с другими временами — так же: <i>Who <b>is</b> singing? Who <b>has</b> got a pen?</i></li>
</ul>
<h5>Вопрос к дополнению</h5>
<span class="formula">Who / What + do / does / did + подлежащее + глагол</span>
<p>Подлежащее остаётся в вопросе, и нужен помощник: <i>I called <b>Anna</b>.</i> → <i><b>Who did</b> you <b>call</b>?</i> — Кому ты звонил?</p>
<h5>Сравним</h5>
<div class="tbl"><table><tr><th>О подлежащем</th><th>О дополнении</th></tr>
<tr><td><i>Who <b>loves</b> Mary?</i> — Кто любит Мэри?</td><td><i>Who <b>does</b> Mary <b>love</b>?</i> — Кого любит Мэри?</td></tr>
<tr><td><i>Who <b>saw</b> you?</i> — Кто тебя видел?</td><td><i>Who <b>did</b> you <b>see</b>?</i> — Кого ты видел?</td></tr>
<tr><td><i>What <b>made</b> you laugh?</i> — Что тебя рассмешило?</td><td><i>What <b>did</b> you <b>make</b>?</i> — Что ты сделал?</td></tr></table></div>
<h5>Частые ошибки</h5>
<ul>
<li><s>Who did call you?</s> → <i>Who called you?</i> — о подлежащем <i>did</i> не нужен</li>
<li><s>Who you called?</s> → <i>Who did you call?</i> — о дополнении без помощника нельзя</li>
<li><s>Who live here?</s> → <i>Who lives here?</i></li>
</ul>
<div class="note"><p><b>Подсказка:</b> если после <i>Who / What</i> в вопросе нет другого «деятеля» (<i>you, she, Tom…</i>) — это вопрос к подлежащему, и <i>do / did</i> не нужен.</p></div>`,
  ex: [['Who told you about this café?', 'Кто рассказал тебе об этом кафе?'], ['What did you tell your manager?', 'Что ты сказал своему руководителю?'], ['What happened at work today?', 'Что случилось сегодня на работе?'], ['Who does Anna live with? — She lives with her sister.', 'С кем живёт Анна? — С сестрой.']],
  q: [
   { p: 'Who ___ the window? It’s cold in here.', o: ['did open', 'opened', 'did opened'], a: 1, w: 'Спрашиваем, кто открыл (подлежащее), — без <i>did</i>.' },
   { p: 'What ___ you buy at the market?', o: ['did', 'do you', 'were'], a: 0, w: 'Спрашиваем, что купил ты (дополнение), — нужен <i>did</i>.' },
   { p: 'Who ___ in this flat?', o: ['does live', 'live', 'lives'], a: 2, w: 'Вопрос к подлежащему в настоящем: <i>who</i> + глагол с -s.' },
   { p: 'Who ___ you see at the party?', o: ['did', 'was', 'are'], a: 0, w: 'Кого видел ты — вопрос к дополнению, нужен <i>did</i>.' },
   { p: 'What ___ (happen) at the meeting yesterday?', gap: ['happened'], w: '<i>What</i> — подлежащее, поэтому без <i>did</i>: <i>happened</i>.' }
  ]
 },
 'a2-pastc': {
  rule: `<p><b>Past Continuous</b> (прошедшее длительное) — действие <b>было в процессе</b> в какой-то момент прошлого: «в 8 вечера я ужинал», «когда ты позвонил, я вёл машину». Начало и конец не важны — важно, что оно шло.</p>
<h5>Когда используем</h5>
<ul>
<li>процесс в определённый момент прошлого: <i>At 9 o’clock yesterday I <b>was working</b>.</i></li>
<li>длинное действие прервано коротким (Past Simple): <i>I <b>was cooking</b> when the phone <b>rang</b>.</i></li>
<li>два действия шли одновременно: <i>While I <b>was cooking</b>, my husband <b>was watching</b> TV.</i></li>
<li>фон, обстановка в рассказе: <i>The sun <b>was shining</b> and birds <b>were singing</b>.</i></li>
</ul>
<h5>Утверждение и отрицание</h5>
<span class="formula">was / were (not) + глагол-ing</span>
<div class="tbl"><table><tr><th>Кто</th><th>Утверждение</th><th>Отрицание</th></tr>
<tr><td>I</td><td><i>I <b>was</b> working</i></td><td><i>I <b>wasn’t</b> working</i></td></tr>
<tr><td>you</td><td><i>you <b>were</b> working</i></td><td><i>you <b>weren’t</b> working</i></td></tr>
<tr><td>he</td><td><i>he <b>was</b> working</i></td><td><i>he <b>wasn’t</b> working</i></td></tr>
<tr><td>she</td><td><i>she <b>was</b> working</i></td><td><i>she <b>wasn’t</b> working</i></td></tr>
<tr><td>it</td><td><i>it <b>was</b> working</i></td><td><i>it <b>wasn’t</b> working</i></td></tr>
<tr><td>we</td><td><i>we <b>were</b> working</i></td><td><i>we <b>weren’t</b> working</i></td></tr>
<tr><td>they</td><td><i>they <b>were</b> working</i></td><td><i>they <b>weren’t</b> working</i></td></tr></table></div>
<h5>Вопрос и краткие ответы</h5>
<span class="formula">Was / Were + кто + глагол-ing?</span>
<div class="tbl"><table><tr><th>Вопрос</th><th>Да</th><th>Нет</th></tr>
<tr><td><i>Was I…?</i></td><td><i>Yes, you were.</i></td><td><i>No, you weren’t.</i></td></tr>
<tr><td><i>Were you…?</i></td><td><i>Yes, I was.</i></td><td><i>No, I wasn’t.</i></td></tr>
<tr><td><i>Was he…?</i></td><td><i>Yes, he was.</i></td><td><i>No, he wasn’t.</i></td></tr>
<tr><td><i>Was she…?</i></td><td><i>Yes, she was.</i></td><td><i>No, she wasn’t.</i></td></tr>
<tr><td><i>Was it…?</i></td><td><i>Yes, it was.</i></td><td><i>No, it wasn’t.</i></td></tr>
<tr><td><i>Were we…?</i></td><td><i>Yes, we were.</i></td><td><i>No, we weren’t.</i></td></tr>
<tr><td><i>Were they…?</i></td><td><i>Yes, they were.</i></td><td><i>No, they weren’t.</i></td></tr></table></div>
<p>С вопросительным словом: <i>What <b>were</b> you <b>doing</b> at 9? Where <b>was</b> she <b>going</b>?</i></p>
<h5>When и while</h5>
<ul>
<li><i>when</i> — обычно с коротким действием (Past Simple): <i>I was sleeping <b>when</b> you called.</i></li>
<li><i>while</i> — с длинным (Past Continuous): <i><b>While</b> I was sleeping, you called.</i></li>
</ul>
<p>Сравните: <i>When she arrived, we <b>were having</b> dinner</i> (уже ужинали) и <i>When she arrived, we <b>had</b> dinner</i> (она пришла, и потом мы поужинали).</p>
<p><b>Слова-подсказки:</b> <i>at 5 o’clock yesterday, at that moment, all evening, when, while</i>.</p>
<div class="note"><p><b>Не забывайте:</b> глаголы состояния (<i>know, want, like</i>) и здесь не ставим в Continuous: <i>I <b>wanted</b> to sleep</i> (не <s>I was wanting</s>).</p></div>`,
  ex: [['At 8 o’clock I was having dinner with my family.', 'В 8 часов я ужинал с семьёй.'], ['She was driving to work when she saw the accident.', 'Она ехала на работу, когда увидела аварию.'], ['What were you doing when I called?', 'Что ты делал, когда я позвонил?'], ['While I was cooking, my husband was watching TV.', 'Пока я готовила, муж смотрел телевизор.']],
  q: [
   { p: 'We ___ TV at 10 o’clock last night.', o: ['were watching', 'was watching', 'watching'], a: 0, w: '<i>We</i> — <i>were</i> + V-ing.' },
   { p: 'I was walking home when I ___ an old friend.', o: ['was meeting', 'met', 'meet'], a: 1, w: 'Короткое действие, которое прервало процесс, — Past Simple.' },
   { p: 'While she ___, the children played in the garden.', o: ['was working', 'is working', 'were working'], a: 0, w: '<i>While</i> + процесс в прошлом; <i>she</i> — <i>was</i>.' },
   { p: '— Were you sleeping when I called? — No, I ___.', o: ['wasn’t', 'weren’t', 'didn’t'], a: 0, w: 'Спросили <i>were you</i>, отвечаем от себя: <i>No, I wasn’t.</i>' },
   { p: 'It ___ (rain) when we left the house.', gap: ['was raining'], w: 'Процесс в тот момент прошлого: <i>was raining</i>.' }
  ]
 },
 'a2-goingto': {
  rule: `<p><b>Be going to</b> — «собираюсь, намерен». Так говорят о будущем, которое уже <b>решено заранее</b>, или о том, что вот-вот случится, потому что мы <b>видим признаки</b>.</p>
<h5>Когда используем</h5>
<ul>
<li>планы и намерения, решение уже принято: <i>I<b>’m going to</b> learn Spanish next year. We<b>’re going to</b> paint the kitchen.</i></li>
<li>прогноз по тому, что видно сейчас: <i>Look at those clouds! It<b>’s going to</b> rain. Be careful — you<b>’re going to</b> fall!</i></li>
</ul>
<h5>Утверждение и отрицание</h5>
<span class="formula">am / is / are (not) + going to + глагол</span>
<div class="tbl"><table><tr><th>Кто</th><th>Утверждение</th><th>Отрицание</th></tr>
<tr><td>I</td><td><i>I’m going to buy</i></td><td><i>I’m not going to buy</i></td></tr>
<tr><td>you</td><td><i>you’re going to buy</i></td><td><i>you aren’t going to buy</i></td></tr>
<tr><td>he</td><td><i>he’s going to buy</i></td><td><i>he isn’t going to buy</i></td></tr>
<tr><td>she</td><td><i>she’s going to buy</i></td><td><i>she isn’t going to buy</i></td></tr>
<tr><td>it</td><td><i>it’s going to rain</i></td><td><i>it isn’t going to rain</i></td></tr>
<tr><td>we</td><td><i>we’re going to buy</i></td><td><i>we aren’t going to buy</i></td></tr>
<tr><td>they</td><td><i>they’re going to buy</i></td><td><i>they aren’t going to buy</i></td></tr></table></div>
<h5>Вопрос и краткие ответы</h5>
<span class="formula">Am / Is / Are + кто + going to + глагол?</span>
<div class="tbl"><table><tr><th>Вопрос</th><th>Да</th><th>Нет</th></tr>
<tr><td><i>Am I going to…?</i></td><td><i>Yes, you are.</i></td><td><i>No, you aren’t.</i></td></tr>
<tr><td><i>Are you going to…?</i></td><td><i>Yes, I am.</i></td><td><i>No, I’m not.</i></td></tr>
<tr><td><i>Is he going to…?</i></td><td><i>Yes, he is.</i></td><td><i>No, he isn’t.</i></td></tr>
<tr><td><i>Is she going to…?</i></td><td><i>Yes, she is.</i></td><td><i>No, she isn’t.</i></td></tr>
<tr><td><i>Is it going to…?</i></td><td><i>Yes, it is.</i></td><td><i>No, it isn’t.</i></td></tr>
<tr><td><i>Are we going to…?</i></td><td><i>Yes, we are.</i></td><td><i>No, we aren’t.</i></td></tr>
<tr><td><i>Are they going to…?</i></td><td><i>Yes, they are.</i></td><td><i>No, they aren’t.</i></td></tr></table></div>
<p>С вопросительным словом: <i>What <b>are</b> you <b>going to</b> do? When <b>is</b> he <b>going to</b> call?</i></p>
<h5>Слова-подсказки</h5>
<p><i>tomorrow, tonight, this weekend, next week / month / year, soon</i>.</p>
<h5>Частые ошибки</h5>
<ul>
<li>без <i>am / is / are</i>: <s>I going to buy</s> → <i>I<b>’m</b> going to buy</i></li>
<li>без <i>to</i>: <s>I’m going buy</s> → <i>I’m going <b>to</b> buy</i></li>
<li>после <i>to</i> — только начальная форма: <s>going to bought</s>, <s>going to buying</s></li>
</ul>
<div class="note"><p>Вместо <i>going to go</i> часто говорят просто Present Continuous: <i>I’m going to the cinema tonight.</i> В разговоре <i>going to</i> звучит как <i>gonna</i>, но писать так в обычном тексте не нужно.</p></div>`,
  ex: [['We’re going to visit Italy in June.', 'В июне мы собираемся поехать в Италию.'], ['I’m not going to work this weekend.', 'В эти выходные я не собираюсь работать.'], ['Be careful! You’re going to fall!', 'Осторожно! Ты сейчас упадёшь!'], ['What are you going to do this evening?', 'Что ты собираешься делать сегодня вечером?']],
  q: [
   { p: 'My sister ___ going to start a new job in May.', o: ['are', 'is', 'does'], a: 1, w: '<i>My sister</i> = she, поэтому <i>is going to</i>.' },
   { p: 'What ___ you going to cook tonight?', o: ['do', 'are', 'will'], a: 1, w: 'Вопрос: <i>are</i> + you + going to + V.' },
   { p: 'He’s driving too fast. He ___ have an accident!', o: ['is going to', 'goes to', 'going to'], a: 0, w: 'Прогноз по видимым признакам — <i>is going to</i>.' },
   { p: '— Is he going to call us? — Yes, he ___.', o: ['is', 'does', 'goes'], a: 0, w: 'Краткий ответ повторяет <i>is</i>: <i>Yes, he is.</i>' },
   { p: 'We ___ (not / buy) a new car this year.', gap: ['aren’t going to buy', "aren't going to buy", 'are not going to buy', '’re not going to buy', "'re not going to buy"], w: 'Отрицание: <i>aren’t going to</i> + V.' }
  ]
 },
 'a2-will': {
  rule: `<p><b>Will</b> — простое будущее время (Future Simple). Им говорят о будущем, которое мы <b>не планировали заранее</b>: о мнениях и прогнозах, о решениях «здесь и сейчас», об обещаниях.</p>
<h5>Когда используем</h5>
<ul>
<li>прогноз-мнение: <i>I think it <b>will</b> be cold tomorrow. You<b>’ll</b> love this film.</i></li>
<li>решение в момент речи: <i>— The phone’s ringing. — I<b>’ll</b> get it!</i></li>
<li>обещание: <i>I<b>’ll</b> call you tonight. I <b>won’t</b> tell anyone.</i></li>
<li>предложение помощи и просьба: <i>I<b>’ll</b> carry your bag. <b>Will</b> you help me?</i></li>
<li>факт о будущем: <i>I<b>’ll</b> be 30 next year.</i></li>
</ul>
<h5>Формы</h5>
<span class="formula">will + глагол — одинаково для всех лиц</span>
<div class="tbl"><table><tr><th></th><th>Полная форма</th><th>Сокращение</th></tr>
<tr><td>утверждение</td><td><i>I / you / he / she / it / we / they <b>will</b> go</i></td><td><i>I’ll, you’ll, he’ll, she’ll, it’ll, we’ll, they’ll go</i></td></tr>
<tr><td>отрицание</td><td><i>… <b>will not</b> go</i></td><td><i>… <b>won’t</b> go</i></td></tr>
<tr><td>вопрос</td><td><i><b>Will</b> you go? What <b>will</b> she say?</i></td><td>—</td></tr></table></div>
<h5>Краткие ответы</h5>
<div class="tbl"><table><tr><th>Вопрос</th><th>Да</th><th>Нет</th></tr>
<tr><td><i>Will I…?</i></td><td><i>Yes, you will.</i></td><td><i>No, you won’t.</i></td></tr>
<tr><td><i>Will you…?</i></td><td><i>Yes, I will.</i></td><td><i>No, I won’t.</i></td></tr>
<tr><td><i>Will he…?</i></td><td><i>Yes, he will.</i></td><td><i>No, he won’t.</i></td></tr>
<tr><td><i>Will she…?</i></td><td><i>Yes, she will.</i></td><td><i>No, she won’t.</i></td></tr>
<tr><td><i>Will it…?</i></td><td><i>Yes, it will.</i></td><td><i>No, it won’t.</i></td></tr>
<tr><td><i>Will we…?</i></td><td><i>Yes, we will.</i></td><td><i>No, we won’t.</i></td></tr>
<tr><td><i>Will they…?</i></td><td><i>Yes, they will.</i></td><td><i>No, they won’t.</i></td></tr></table></div>
<p>В кратком «да» не сокращаем: <i>Yes, I will</i> (не <s>Yes, I’ll</s>).</p>
<h5>Слова-подсказки</h5>
<p><i>I think, I’m sure, I hope, probably, maybe, perhaps</i>; <i>tomorrow, next week, soon</i>. <i>Probably</i> стоит после <i>will</i>, но перед <i>won’t</i>: <i>He’ll <b>probably</b> come. He <b>probably</b> won’t come.</i></p>
<h5>Will или going to?</h5>
<ul>
<li>решили только что → <i>will</i>: <i>OK, I’ll buy some milk.</i></li>
<li>решили заранее → <i>going to</i>: <i>I’m going to buy a new car.</i></li>
<li>прогноз-мнение → <i>will</i>; прогноз по видимым признакам → <i>going to</i>.</li>
</ul>
<div class="note"><p>После <i>will</i> — начальная форма без <i>to</i> и без -s: <s>will to go</s>, <s>she will goes</s> → <i>she will go</i>. А «думаю, что не…» по-английски обычно звучит так: <i>I <b>don’t think</b> it will rain.</i></p></div>`,
  ex: [['I’m sure you’ll pass the exam.', 'Я уверена, ты сдашь экзамен.'], ['I’m tired. I think I’ll go to bed.', 'Я устал. Пожалуй, пойду спать.'], ['Don’t worry, I won’t tell anyone.', 'Не волнуйся, я никому не скажу.'], ['Will you help me with this box? — Yes, I will.', 'Поможешь мне с этой коробкой? — Да.']],
  q: [
   { p: 'Don’t worry, I ___ you with the boxes.', o: ['’ll help', 'help', '’ll to help'], a: 0, w: 'Предложение помощи — <i>will</i> + V без <i>to</i>.' },
   { p: 'She ___ probably come to the party tomorrow. She’s very busy.', o: ['doesn’t', 'won’t', 'isn’t'], a: 1, w: 'Прогноз о будущем, отрицание — <i>won’t</i>.' },
   { p: 'I’m sure the weather ___ be nice tomorrow.', o: ['will', 'is', 'does'], a: 0, w: '<i>I’m sure</i> + будущее — прогноз через <i>will</i>.' },
   { p: '— Will they come to the meeting? — No, they ___.', o: ['don’t', 'won’t', 'willn’t'], a: 1, w: 'Отрицательная форма <i>will</i> — <i>won’t</i>.' },
   { p: '— There’s no milk. — OK, I ___ (buy) some.', gap: ['’ll buy', "'ll buy", 'will buy'], w: 'Решение в момент речи — <i>I’ll buy</i>.' }
  ]
 },
 'a2-ppintro': {
  rule: `<p><b>Present Perfect</b> (настоящее совершённое) связывает прошлое с настоящим. На уровне A2 главное его значение — <b>жизненный опыт</b>: было ли это когда-нибудь в жизни. Когда именно — не важно и не называется.</p>
<h5>Когда используем</h5>
<ul>
<li>опыт «когда-либо в жизни»: <i>I<b>’ve been</b> to London. She<b>’s tried</b> sushi.</i></li>
<li>сколько раз: <i>We<b>’ve seen</b> this film three times.</i></li>
<li>опыта не было: <i>I<b>’ve never</b> ridden a horse.</i></li>
</ul>
<h5>Формы</h5>
<span class="formula">have / has + V3 (третья форма глагола)</span>
<div class="tbl"><table><tr><th>Кто</th><th>Утверждение</th><th>Отрицание</th><th>Вопрос → краткий ответ</th></tr>
<tr><td>I</td><td><i>I’ve seen</i></td><td><i>I haven’t seen</i></td><td><i>Have I…? — Yes, you have. / No, you haven’t.</i></td></tr>
<tr><td>you</td><td><i>you’ve seen</i></td><td><i>you haven’t seen</i></td><td><i>Have you…? — Yes, I have. / No, I haven’t.</i></td></tr>
<tr><td>he</td><td><i>he’s seen</i></td><td><i>he hasn’t seen</i></td><td><i>Has he…? — Yes, he has. / No, he hasn’t.</i></td></tr>
<tr><td>she</td><td><i>she’s seen</i></td><td><i>she hasn’t seen</i></td><td><i>Has she…? — Yes, she has. / No, she hasn’t.</i></td></tr>
<tr><td>it</td><td><i>it’s been</i></td><td><i>it hasn’t been</i></td><td><i>Has it…? — Yes, it has. / No, it hasn’t.</i></td></tr>
<tr><td>we</td><td><i>we’ve seen</i></td><td><i>we haven’t seen</i></td><td><i>Have we…? — Yes, we have. / No, we haven’t.</i></td></tr>
<tr><td>they</td><td><i>they’ve seen</i></td><td><i>they haven’t seen</i></td><td><i>Have they…? — Yes, they have. / No, they haven’t.</i></td></tr></table></div>
<h5>Третья форма (V3)</h5>
<ul>
<li>у правильных глаголов совпадает с V2: <i>visit → visited, try → tried, stop → stopped</i></li>
<li>у неправильных — третья колонка таблицы: <i>be → been, see → seen, eat → eaten, do → done, go → gone, write → written, buy → bought, make → made</i></li>
</ul>
<h5>Ever, never, been / gone</h5>
<ul>
<li><i>ever</i> — «когда-нибудь», в вопросах, перед V3: <i>Have you <b>ever</b> been to Japan?</i></li>
<li><i>never</i> — «никогда», без <i>not</i>: <i>I’ve <b>never</b> seen snow</i> (не <s>I haven’t never</s>).</li>
<li><i>been to</i> — «бывал и вернулся», <i>gone to</i> — «уехал и сейчас там»: <i>She’s <b>been</b> to Italy</i> / <i>She’s <b>gone</b> to Italy</i> (её сейчас нет).</li>
</ul>
<h5>Present Perfect или Past Simple?</h5>
<p>Как только называем <b>когда</b> (<i>yesterday, last year, in 2020, two days ago</i>), нужен Past Simple. Часто разговор начинают с Present Perfect, а подробности рассказывают в Past Simple: <i>— Have you ever been to Paris? — Yes, I have. I <b>went</b> there last year.</i></p>
<div class="note"><p>Сокращение <i>’s</i> бывает и <i>is</i>, и <i>has</i>: <i>She’s tired</i> = she is; <i>She’s seen it</i> = she has (после него V3).</p></div>`,
  ex: [['Have you ever been to Turkey? — Yes, I have.', 'Ты когда-нибудь был в Турции? — Да.'], ['I’ve never ridden a horse.', 'Я никогда не ездил верхом.'], ['My parents have seen this film three times.', 'Мои родители смотрели этот фильм три раза.'], ['She’s been to London, but she hasn’t been to Paris.', 'Она бывала в Лондоне, но не бывала в Париже.']],
  q: [
   { p: '___ your brother ever worked abroad?', o: ['Have', 'Has', 'Did'], a: 1, w: '<i>Your brother</i> = he, поэтому <i>has</i> + V3.' },
   { p: 'I’ve never ___ a marathon.', o: ['ran', 'run', 'running'], a: 1, w: 'Третья форма <i>run</i> — <i>run</i>.' },
   { p: 'We ___ been to Japan.', o: ['have never', 'haven’t never', 'never have'], a: 0, w: '<i>Never</i> уже отрицание, его ставим между <i>have</i> и V3.' },
   { p: '— Has she ever tried sushi? — Yes, she ___.', o: ['has', 'have', 'did'], a: 0, w: 'Краткий ответ повторяет <i>has</i>: <i>Yes, she has.</i>' },
   { p: 'Have you ever ___ (eat) octopus?', gap: ['eaten'], w: 'Третья форма <i>eat</i> — <i>eaten</i>.' }
  ]
 },
 'a2-ppjust': {
  rule: `<p>Present Perfect также сообщает <b>новости</b> и говорит о <b>результате, который важен сейчас</b>: «Я потерял ключи» (и сейчас их нет), «Она уже ушла» (её здесь нет). Чаще всего рядом стоят слова <b>just, already, yet</b>.</p>
<span class="formula">have / has + just / already + V3 · haven’t / hasn’t + V3 … yet · Have / Has … V3 … yet?</span>
<h5>Три слова</h5>
<div class="tbl"><table><tr><th>Слово</th><th>Значение</th><th>Место</th><th>Пример</th></tr>
<tr><td><i>just</i></td><td>только что</td><td>между have / has и V3</td><td><i>I’ve <b>just</b> finished.</i></td></tr>
<tr><td><i>already</i></td><td>уже (раньше, чем ждали)</td><td>между have / has и V3</td><td><i>She’s <b>already</b> left.</i></td></tr>
<tr><td><i>yet</i> в вопросе</td><td>уже?</td><td>в конце</td><td><i>Have you eaten <b>yet</b>?</i></td></tr>
<tr><td><i>yet</i> в отрицании</td><td>ещё не</td><td>в конце</td><td><i>I haven’t eaten <b>yet</b>.</i></td></tr></table></div>
<h5>Когда используем</h5>
<ul>
<li>свежие новости: <i>I<b>’ve just</b> got a new job! The train <b>has just</b> arrived.</i></li>
<li>результат сейчас: <i>I<b>’ve lost</b> my keys</i> (и не могу войти), <i>He<b>’s broken</b> his leg</i> (нога в гипсе).</li>
<li>сделано ли то, чего ждали: <i>Have you done your homework <b>yet</b>? — Yes, I<b>’ve already</b> done it. / No, not <b>yet</b>.</i></li>
</ul>
<h5>Краткие ответы</h5>
<div class="tbl"><table><tr><th>Вопрос</th><th>Да</th><th>Нет</th></tr>
<tr><td><i>Have I…?</i></td><td><i>Yes, you have.</i></td><td><i>No, you haven’t.</i></td></tr>
<tr><td><i>Have you…?</i></td><td><i>Yes, I have.</i></td><td><i>No, I haven’t.</i></td></tr>
<tr><td><i>Has he…?</i></td><td><i>Yes, he has.</i></td><td><i>No, he hasn’t.</i></td></tr>
<tr><td><i>Has she…?</i></td><td><i>Yes, she has.</i></td><td><i>No, she hasn’t.</i></td></tr>
<tr><td><i>Has it…?</i></td><td><i>Yes, it has.</i></td><td><i>No, it hasn’t.</i></td></tr>
<tr><td><i>Have we…?</i></td><td><i>Yes, we have.</i></td><td><i>No, we haven’t.</i></td></tr>
<tr><td><i>Have they…?</i></td><td><i>Yes, they have.</i></td><td><i>No, they haven’t.</i></td></tr></table></div>
<p>На вопрос с <i>yet</i> часто отвечают коротко: <i>No, not yet.</i> — Нет, ещё нет.</p>
<h5>Present Perfect или Past Simple?</h5>
<p>Если назван момент в прошлом — Past Simple: <i>I’ve <b>just</b> seen Tom</i>, но <i>I <b>saw</b> Tom <b>an hour ago</b></i>. (В американском английском с <i>just, already, yet</i> часто говорят и Past Simple: <i>I just saw him.</i>)</p>
<div class="note"><p><b>Частая ошибка:</b> <i>yet</i> в утверждении. <s>I’ve finished yet.</s> → <i>I’ve <b>already</b> finished.</i> <i>Yet</i> — только в вопросах и отрицаниях.</p></div>`,
  ex: [['I’ve just had lunch, so I’m not hungry.', 'Я только что пообедал, поэтому не голоден.'], ['We’ve already booked the hotel.', 'Мы уже забронировали отель.'], ['Has the taxi arrived yet? — No, not yet.', 'Такси уже приехало? — Нет, ещё нет.'], ['Oh no! I’ve lost my keys.', 'О нет! Я потерял ключи.']],
  q: [
   { p: 'I haven’t finished the report ___.', o: ['already', 'yet', 'just'], a: 1, w: 'В отрицании «ещё не» — <i>yet</i> в конце.' },
   { p: 'She ___ left. You can still catch her at the bus stop.', o: ['has just', 'just has', 'have just'], a: 0, w: '<i>Just</i> стоит между <i>has</i> и V3; <i>she</i> — <i>has</i>.' },
   { p: '— Let’s watch this film. — No, I’ve ___ seen it.', o: ['yet', 'already', 'ever'], a: 1, w: '«Уже видел» в утверждении — <i>already</i>.' },
   { p: 'I ___ Tom an hour ago.', o: ['saw', 'have seen', 'have just seen'], a: 0, w: 'Назван момент в прошлом (<i>an hour ago</i>) — Past Simple.' },
   { p: 'Hurry up! The film has ___ (только что) started.', gap: ['just'], w: '«Только что» — <i>just</i>, между <i>has</i> и V3.' }
  ]
 }
};
LEVELS.find(l => l.id === 'a2').topics.forEach(t => { if (A2_LESSONS_A[t.id]) Object.assign(t, A2_LESSONS_A[t.id]); });
PASSES.a2.push(
  {k:'c',t:'a2-pcvsps',p:'I usually ___ to work, but today I’m taking a taxi.',o:['walk','am walking','walking'],a:0,w:'<i>Usually</i> — привычка, Present Simple.'},
  {k:'e',t:'a2-stative',parts:['I','am not believing','this story.','It’s too strange.'],a:1,fix:'don’t believe',w:'<i>Believe</i> — глагол состояния, не бывает в Continuous.'},
  {k:'e',t:'a2-past',parts:['Where','did you','went','on holiday?'],a:2,fix:'go',w:'После <i>did</i> — начальная форма: <i>go</i>.'},
  {k:'t',t:'a2-subjq',ru:'Кто приготовил ужин?',o:['Who cooked dinner?','Who did cook dinner?','Who did you cook dinner?'],a:0,w:'Вопрос к подлежащему — без <i>did</i>.'},
  {k:'t',t:'a2-ppjust',ru:'Ты уже собрал чемодан?',o:['Have you packed your suitcase yet?','Did you pack your suitcase already yesterday?','Have you packed your suitcase just?'],a:0,w:'«Уже?» в вопросе — Present Perfect + <i>yet</i> в конце.'}
);
