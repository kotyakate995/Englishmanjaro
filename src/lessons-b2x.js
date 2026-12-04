// B2 lessons for topics added when the map grew.
const B2_LESSONS_X = {
 'b2-likely': {
  rule: `<p>Вероятность можно выразить не только модальными глаголами, но и <b>прилагательными</b>: «скорее всего», «вряд ли», «наверняка», «обязательно». Особенность: подлежащим становится сам человек или событие — <i><b>He</b> is likely to win.</i></p>
<h5>Конструкции с to + V</h5>
<div class="tbl"><table><tr><th>Конструкция</th><th>Значение</th><th>Пример</th></tr>
<tr><td>be likely to</td><td>скорее всего</td><td><i>Prices <b>are likely to rise</b>.</i></td></tr>
<tr><td>be unlikely to</td><td>вряд ли</td><td><i>She’s <b>unlikely to agree</b>.</i></td></tr>
<tr><td>be certain / sure to</td><td>наверняка (уверен говорящий)</td><td><i>It’s <b>sure to rain</b>.</i></td></tr>
<tr><td>be bound to</td><td>обязательно, неизбежно</td><td><i>Something <b>is bound to go</b> wrong.</i></td></tr>
<tr><td>be due to</td><td>по плану, по расписанию</td><td><i>The train <b>is due to arrive</b> at 6.</i></td></tr></table></div>
<p>О прошлом и о процессе: <i>He’s likely <b>to have left</b> already. They’re bound <b>to be waiting</b> for us.</i></p>
<h5>Конструкция с it</h5>
<span class="formula">It’s likely / unlikely / certain / probable / possible + that + предложение</span>
<p><i>It’s likely that prices will rise. It’s possible that he forgot.</i> С <i>bound</i> и <i>due</i> так нельзя: <s>It’s bound that…</s></p>
<h5>Степень</h5>
<p>Усиливаем: <i><b>very / highly</b> likely, <b>quite</b> likely</i>; <i><b>highly</b> unlikely</i> — крайне маловероятно. <i>Most likely</i> работает и как наречие: <i>He’ll <b>most likely</b> be late.</i> Просто <i>He will likely come</i> — американский вариант; в британском чаще <i>He’ll <b>probably</b> come.</i></p>
<h5>Частые ошибки</h5>
<ul>
<li><b>probable</b> и <b>possible</b> не используются с человеком + to: <s>He is probable to win</s> → <i>It’s probable that he’ll win</i> или <i>He’s likely to win.</i></li>
<li>не путайте: <i>He’s sure <b>to win</b></i> — уверен <b>я</b>, что он выиграет; <i>He’s sure <b>he’ll win</b></i> — уверен <b>он сам</b>.</li>
</ul>
<div class="note"><p><b>Шпаргалка:</b> человек / событие + <i>is likely / bound / sure / due</i> + <i>to</i> + V.</p></div>`,
  ex: [
   ['Prices are likely to rise again next year.', 'Цены, скорее всего, снова вырастут в следующем году.'],
   ['Don’t worry, she’s bound to call back.', 'Не волнуйся, она обязательно перезвонит.'],
   ['The flight is due to land at 6.40.', 'По расписанию самолёт садится в 6:40.']
  ],
  q: [
   { p: 'It’s ___ that the meeting will be postponed.', o: ['likely', 'bound', 'due'], a: 0, w: 'Конструкция <i>It’s … that</i> возможна с <i>likely</i>, но не с <i>bound</i> или <i>due</i>.' },
   { p: 'She’s very experienced. She’s ___ to get the job.', o: ['bound', 'probable', 'possible'], a: 0, w: '<i>probable</i> и <i>possible</i> не используются с to + V после человека.' },
   { p: 'Our team is much stronger — we’re sure ___.', o: ['to win', 'that win', 'winning'], a: 0, w: 'Уверенность говорящего — <i>be sure to + V</i>.' },
   { p: 'It’s highly ___ (маловероятно) that they’ll agree to our terms.', gap: ['unlikely'], w: '«Маловероятно» — <i>unlikely</i>.' }
  ]
 },
 'b2-whether': {
  rule: `<p><b>Whether</b> значит «ли» и вводит выбор между вариантами: «да или нет», «это или то». Во многих случаях его можно заменить на <b>if</b>, но есть позиции, где возможен <b>только whether</b>.</p>
<h5>Где if и whether взаимозаменяемы</h5>
<p>В косвенных вопросах после <i>ask, know, wonder, check, find out, not sure</i>: <i>I don’t know <b>whether / if</b> he’s coming. She asked <b>whether / if</b> I was ready.</i> <i>if</i> разговорнее, <i>whether</i> нейтральнее и официальнее.</p>
<h5>Где только whether</h5>
<div class="tbl"><table><tr><th>Позиция</th><th>Пример</th></tr>
<tr><td>перед to + V</td><td><i>I can’t decide <b>whether to go</b>.</i></td></tr>
<tr><td>после предлога</td><td><i>It depends <b>on whether</b> he agrees.</i></td></tr>
<tr><td>сразу перед or not</td><td><i>I’ll go <b>whether or not</b> you come.</i></td></tr>
<tr><td>в начале, как подлежащее</td><td><i><b>Whether</b> he’ll come is unclear.</i></td></tr>
<tr><td>после the question is / the decision</td><td><i>The question is <b>whether</b> we can afford it.</i></td></tr></table></div>
<p><i>or not</i> в конце допустимо и с if: <i>I don’t know if he’s coming <b>or not</b>.</i> А вот <s>if or not</s> — ошибка.</p>
<h5>Whether … or — «неважно, … или …»</h5>
<p>Уступка: <i>You’ll have to pay, <b>whether</b> you like it <b>or not</b>. <b>Whether</b> you go by train <b>or</b> by bus, it takes two hours.</i> Здесь <i>if</i> невозможен.</p>
<h5>Двусмысленность</h5>
<p><i>Let me know <b>if</b> you’re coming</i> — сообщи, <b>если</b> придёшь (молчание = не придёшь). <i>Let me know <b>whether</b> you’re coming</i> — сообщи <b>в любом случае</b>, придёшь или нет.</p>
<p>Не путайте на письме: <b>whether</b> («ли») и <b>weather</b> («погода») звучат одинаково.</p>
<div class="note"><p><b>Безопасный выбор:</b> не уверены — ставьте <i>whether</i>. Он правилен везде, где <i>if</i> значит «ли», а наоборот — нет.</p></div>`,
  ex: [
   ['You’re going to that meeting, whether you like it or not.', 'Нравится тебе или нет, ты пойдёшь на это совещание.'],
   ['We haven’t decided whether to sell the flat.', 'Мы не решили, продавать ли квартиру.'],
   ['It depends on whether the bank approves the loan.', 'Это зависит от того, одобрит ли банк кредит.']
  ],
  q: [
   { p: 'I can’t decide ___ to accept the offer.', o: ['whether', 'if', 'that'], a: 0, w: 'Перед to + V — только <i>whether</i>.' },
   { p: 'We’ll finish on time, ___ or not the client pays extra.', o: ['whether', 'if', 'either'], a: 0, w: 'Сразу перед <i>or not</i> — только <i>whether</i>.' },
   { p: 'There was a long discussion about ___ we should move the office.', o: ['whether', 'if', 'that'], a: 0, w: 'После предлога (<i>about</i>) — только <i>whether</i>.' },
   { p: '___ he’s telling the truth is still unclear.', gap: ['Whether', 'whether'], w: 'Придаточное-подлежащее в начале предложения — <i>Whether</i>.' }
  ]
 },
 'b2-ppsvsc': {
  rule: `<p><b>Present Perfect Simple</b> и <b>Present Perfect Continuous</b> оба связывают прошлое с настоящим. Разница — в фокусе: Simple смотрит на <b>результат</b>, Continuous — на <b>процесс</b> и его длительность.</p>
<div class="tbl"><table><tr><th></th><th>Simple</th><th>Continuous</th></tr>
<tr><td>форма</td><td>have / has + V3</td><td>have / has been + V-ing</td></tr>
<tr><td>фокус</td><td>что сделано, результат</td><td>чем занимался, как долго</td></tr>
<tr><td>вопрос</td><td><i>How many? How much?</i></td><td><i>How long?</i></td></tr>
<tr><td>пример</td><td><i>I’<b>ve written</b> three emails.</i></td><td><i>I’<b>ve been writing</b> emails all morning.</i></td></tr></table></div>
<h5>Когда Simple</h5>
<ul>
<li>есть <b>количество</b> или число раз: <i>She’<b>s read</b> ten pages. I’<b>ve called</b> him twice.</i> (<s>I’ve been calling him twice</s>)</li>
<li>действие <b>закончено</b> и важен результат: <i>I’<b>ve painted</b> the kitchen — come and see!</i></li>
<li>глаголы состояния <i>know, own, believe, like, be</i>: <i>I’<b>ve known</b> her for years</i> (<s>have been knowing</s>).</li>
<li>с <i>already, yet, just, ever, never</i> обычно Simple.</li>
</ul>
<h5>Когда Continuous</h5>
<ul>
<li>важна <b>длительность</b>: <i>It’<b>s been raining</b> since morning. How long <b>have</b> you <b>been waiting</b>?</i></li>
<li>видны <b>следы</b> недавнего занятия: <i>Your eyes are red. <b>Have</b> you <b>been crying</b>?</i></li>
<li>действие <b>не закончено</b> или неважно, закончено ли: <i>I’<b>ve been reading</b> your report</i> — читал, но, возможно, не дочитал. Сравните: <i>I’<b>ve read</b> your report</i> — дочитал, могу обсуждать.</li>
<li>повторяется в последнее время: <i>I’<b>ve been going</b> to the gym a lot lately.</i></li>
</ul>
<p>С <i>live, work, teach, study</i> + <i>for / since</i> разница почти не ощущается: <i>I’ve lived / I’ve been living here for five years.</i></p>
<div class="note"><p><b>Проверка:</b> уместен вопрос «сколько?» — Simple; «как долго?» или «чем ты занимался?» — Continuous.</p></div>`,
  ex: [
   ['I’ve been painting the kitchen all morning, so I’m covered in paint.', 'Красил всё утро — видны следы; закончил ли, неважно.'],
   ['I’ve painted the kitchen — come and have a look!', 'Покрасил: готовый результат.'],
   ['She’s written four chapters of her book so far.', 'Количество — только Simple.']
  ],
  q: [
   { p: 'I’m exhausted. I ___ in the garden all afternoon.', o: ['’ve been digging', '’ve dug', 'dig'], a: 0, w: 'Длительность и следы (устал) — Continuous.' },
   { p: 'He ___ four cups of coffee since breakfast.', o: ['’s had', '’s been having', '’d been having'], a: 0, w: 'Есть количество — Simple.' },
   { p: 'I ___ this book for weeks, but I’m only halfway through.', o: ['’ve been reading', '’ve read', 'read'], a: 0, w: 'Действие не закончено, важен процесс — Continuous.' },
   { p: 'Sorry, I ___ (not finish) the report yet.', gap: ['haven’t finished', "haven't finished", 'have not finished'], w: 'Речь о результате (его пока нет) — Simple.' }
  ]
 },
 'b2-verbpat': {
  rule: `<p>Большинство глаголов присоединяют следующий глагол одним способом: <i>enjoy <b>doing</b>, decide <b>to do</b></i>. Но есть группа, где <b>смысл меняется</b> в зависимости от формы: -ing или to + V. Их нужно знать парами. Общая логика: <b>-ing</b> смотрит на то, что уже было или происходит, <b>to + V</b> — на то, что впереди.</p>
<div class="tbl"><table><tr><th>Глагол</th><th>+ V-ing</th><th>+ to V</th></tr>
<tr><td>remember</td><td>помнить, что сделал: <i>I remember <b>locking</b> the door.</i></td><td>не забыть сделать: <i>Remember <b>to lock</b> the door.</i></td></tr>
<tr><td>forget</td><td>забыть, как было (обычно never): <i>I’ll never forget <b>meeting</b> him.</i></td><td>забыть сделать: <i>I forgot <b>to call</b> her.</i></td></tr>
<tr><td>stop</td><td>прекратить: <i>He stopped <b>smoking</b>.</i></td><td>остановиться, чтобы: <i>He stopped <b>to buy</b> water.</i></td></tr>
<tr><td>try</td><td>попробовать как способ: <i>Try <b>restarting</b> it.</i></td><td>постараться: <i>I tried <b>to open</b> it, but couldn’t.</i></td></tr>
<tr><td>regret</td><td>жалеть о сделанном: <i>I regret <b>saying</b> that.</i></td><td>с сожалением сообщить: <i>We regret <b>to inform</b> you…</i></td></tr>
<tr><td>go on</td><td>продолжать то же: <i>She went on <b>talking</b>.</i></td><td>затем перейти к другому: <i>She went on <b>to explain</b> the plan.</i></td></tr>
<tr><td>mean</td><td>означать, влечь за собой: <i>It means <b>moving</b>.</i></td><td>намереваться: <i>I didn’t mean <b>to upset</b> you.</i></td></tr>
<tr><td>need</td><td>нуждается, чтобы сделали: <i>The car needs <b>washing</b>.</i></td><td>нужно сделать: <i>I need <b>to wash</b> the car.</i></td></tr>
<tr><td>like</td><td>нравится: <i>I like <b>swimming</b>.</i></td><td>считать правильным: <i>I like <b>to pay</b> bills on time.</i></td></tr></table></div>
<p><b>need doing</b> имеет пассивный смысл: <i>The car needs washing</i> = <i>The car needs to be washed</i>.</p>
<h5>Почти без разницы</h5>
<p><i>begin, start, continue, love, hate, prefer</i> — оба варианта: <i>It started <b>raining / to rain</b>.</i> Но после <i>would like / would love / would prefer</i> — только <b>to</b>: <i>I’d like <b>to go</b></i> (<s>I’d like going</s>).</p>
<h5>Частые ошибки</h5>
<ul>
<li><s>I remember to see him last year</s> → <i>I remember <b>seeing</b> him</i> — это воспоминание.</li>
<li><s>The house needs to paint</s> → <i>needs <b>painting</b> / needs <b>to be painted</b></i>.</li>
</ul>
<div class="note"><p><b>Подсказка:</b> -ing — «назад», к сделанному; to — «вперёд», к тому, что предстоит.</p></div>`,
  ex: [
   ['We regret to inform you that your application has been unsuccessful.', 'С сожалением сообщаем, что ваша заявка отклонена (официально).'],
   ['After the introduction, she went on to explain the budget.', 'После вступления она перешла к бюджету.'],
   ['Taking this job would mean moving to another city.', 'Эта работа означала бы переезд в другой город.']
  ],
  q: [
   { p: 'I regret ___ him the money. He never paid me back.', o: ['lending', 'to lend', 'lend'], a: 0, w: 'Жалею о сделанном в прошлом — <i>regret doing</i>.' },
   { p: 'After the introduction, the speaker went on ___ the main problem.', o: ['to describe', 'describing', 'describe'], a: 0, w: 'Переход к следующему этапу — <i>go on to do</i>.' },
   { p: 'Sorry, I didn’t mean ___ you.', o: ['to upset', 'upsetting', 'upset'], a: 0, w: 'Намерение — <i>mean to do</i>.' },
   { p: 'The windows are filthy. They need ___ (clean).', gap: ['cleaning', 'to be cleaned'], w: '<i>need doing</i> = <i>need to be done</i>.' }
  ]
 },
 'b2-determ': {
  rule: `<p>Слова «все, каждый, весь, ни один» в английском различаются тоньше, чем в русском. Выбор зависит от того, считаем ли мы предметы <b>по одному</b> или <b>вместе</b>, и от того, что стоит дальше: ед. число, мн. число или <i>of</i>.</p>
<div class="tbl"><table><tr><th>Слово</th><th>С чем</th><th>Значение</th><th>Пример</th></tr>
<tr><td>every</td><td>ед. ч.</td><td>все без исключения, как группа (от трёх)</td><td><i><b>Every</b> student passed.</i></td></tr>
<tr><td>each</td><td>ед. ч.</td><td>каждый по отдельности; можно о двух</td><td><i><b>Each</b> room has a TV.</i></td></tr>
<tr><td>all</td><td>мн. ч., неисчисл.</td><td>все, весь</td><td><i><b>all</b> (the) students, <b>all</b> the money</i></td></tr>
<tr><td>whole</td><td>ед. ч. исчисл.</td><td>целиком</td><td><i>the <b>whole</b> day, my <b>whole</b> life</i></td></tr>
<tr><td>no</td><td>любое сущ.</td><td>ни одного = not any</td><td><i>There’s <b>no</b> milk.</i></td></tr>
<tr><td>none of</td><td>the / my / them…</td><td>никто, ни один из</td><td><i><b>None of</b> them came.</i></td></tr>
<tr><td>both / either / neither</td><td>о двух</td><td>оба / любой из двух / ни один из двух</td><td><i><b>Neither</b> answer is right.</i></td></tr></table></div>
<h5>С of</h5>
<p><i>each of, all of, none of, both of, either of, neither of</i> + <i>the / my / these</i> или местоимение: <i>each of <b>the</b> rooms, all of <b>us</b></i>. С <b>every</b> и <b>no</b> так нельзя: <s>every of us</s> → <i><b>every one</b> of us / <b>each</b> of us</i>; <s>no of them</s> → <i><b>none</b> of them</i>.</p>
<h5>Согласование</h5>
<ul>
<li>после <i>every / each</i> глагол в ед. ч.: <i>Every student <b>has</b>…</i></li>
<li>после <i>all</i> + мн. ч. — мн. ч.: <i>All the students <b>have</b>…</i></li>
<li>после <i>none of</i> + мн. ч. возможны оба: <i>None of them <b>was / were</b> ready</i> (ед. ч. официальнее).</li>
<li>с <i>no / none</i> второе отрицание не нужно: <s>I didn’t see none</s> → <i>I saw none / I didn’t see any</i>.</li>
</ul>
<h5>Другие тонкости</h5>
<ul>
<li><b>whole</b> не ставят перед неисчисляемыми: <s>the whole money</s> → <i>all the money</i>.</li>
<li><i>all day</i> = <i>the whole day</i> (весь день), а <i>every day</i> — каждый день.</li>
<li>интервалы — через <b>every</b>: <i>every two weeks, every other day</i> (через день).</li>
<li>«все» как подлежащее — <b>everyone / everybody</b> (глагол в ед. ч.): <i><b>Everyone</b> is here.</i></li>
</ul>
<div class="note"><p><b>Быстрый выбор:</b> про двух — <i>each, both, either, neither</i>; перед <i>of</i> — <i>each / all / none</i>, но не <i>every / no</i>.</p></div>`,
  ex: [
   ['Each room has its own bathroom.', 'В каждой комнате (по отдельности) своя ванная.'],
   ['I spent the whole weekend writing reports.', 'Я потратила весь уикенд на отчёты.'],
   ['None of my colleagues knew about the changes.', 'Никто из коллег не знал об изменениях.']
  ],
  q: [
   { p: 'She wore a ring on ___ hand.', o: ['each', 'every', 'all'], a: 0, w: 'Предметов два — только <i>each</i>.' },
   { p: 'We spent ___ money on the renovation.', o: ['all our', 'our whole', 'every'], a: 0, w: '<i>whole</i> не используется с неисчисляемыми — <i>all our money</i>.' },
   { p: '___ of the candidates had the right experience, so we advertised the job again.', o: ['None', 'No', 'Every'], a: 0, w: 'Перед <i>of</i> — <i>none</i>, не <i>no</i>.' },
   { p: 'The buses run ___ ten minutes.', gap: ['every'], w: 'Интервал — <i>every</i> + число + период.' }
  ]
 },
 'b2-purpose': {
  rule: `<p>Цель («чтобы», «для того чтобы») в английском выражается несколькими способами. Выбор зависит от того, <b>одно ли подлежащее</b> в обеих частях, есть ли <b>отрицание</b> и насколько официален стиль.</p>
<div class="tbl"><table><tr><th>Конструкция</th><th>Когда</th><th>Пример</th></tr>
<tr><td>to + V</td><td>самый частый, одно подлежащее</td><td><i>I came <b>to help</b>.</i></td></tr>
<tr><td>in order to / so as to + V</td><td>официальнее, одно подлежащее</td><td><i>We left early <b>in order to</b> avoid traffic.</i></td></tr>
<tr><td>in order not to / so as not to + V</td><td>«чтобы не»</td><td><i>I whispered <b>so as not to</b> wake him.</i></td></tr>
<tr><td>so that + can / could / will / would</td><td>разные подлежащие, отрицание</td><td><i>I’ll write it down <b>so that</b> you <b>don’t</b> forget.</i></td></tr>
<tr><td>for + сущ. / V-ing</td><td>цель-предмет; назначение вещи</td><td><i>I went out <b>for</b> a coffee. A knife <b>for</b> cutting bread.</i></td></tr>
<tr><td>in case + Present Simple</td><td>на всякий случай</td><td><i>Take a map <b>in case</b> you get lost.</i></td></tr></table></div>
<h5>So that: время</h5>
<p>О настоящем и будущем — <i>can / will</i>: <i>I’m leaving now <b>so that</b> I <b>can</b> catch the bus.</i> О прошлом — <i>could / would</i>: <i>She spoke slowly <b>so that</b> everyone <b>could</b> understand.</i></p>
<h5>In case — не «если»</h5>
<p><i>in case</i> — мера предосторожности заранее: <i>Take an umbrella <b>in case</b> it rains</i> — возьми сейчас, на всякий случай. <i>Take an umbrella <b>if</b> it rains</i> — возьми, только если пойдёт. После <i>in case</i> о будущем — Present Simple, без <i>will</i>.</p>
<h5>Частые ошибки</h5>
<ul>
<li><s>for to buy</s>, <s>for buy</s> → <i>I went to the shop <b>to buy</b> bread.</i></li>
<li>простое <i>not to</i> для цели звучит неестественно: вместо <i>I hurried not to be late</i> лучше <i>so as not to be late</i> или <i>so that I wouldn’t be late</i>.</li>
<li>после <i>so that</i> нужно подлежащее: <s>so that catch the bus</s> → <i>so that I can catch the bus</i>.</li>
</ul>
<div class="note"><p><b>Ответ на «зачем?»</b> — просто <i>to</i> + V: <i>Why did you go there? — <b>To see</b> a friend.</i></p></div>`,
  ex: [
   ['I left early so as not to miss the train.', 'Я вышел рано, чтобы не опоздать на поезд.'],
   ['She spoke slowly so that everyone could understand.', 'Она говорила медленно, чтобы все поняли.'],
   ['Take some cash in case the card doesn’t work.', 'Возьми наличные на случай, если карта не сработает.']
  ],
  q: [
   { p: 'He’s saving money ___ buy a car.', o: ['in order to', 'for', 'so that'], a: 0, w: 'Перед глаголом — <i>in order to</i>; <i>for buy</i> невозможно, а после <i>so that</i> нужно подлежащее.' },
   { p: 'Write the code down ___ you forget it.', o: ['in case', 'so that', 'in order to'], a: 0, w: 'Мера предосторожности — <i>in case</i>.' },
   { p: 'I’ll send you the address ___ you can find us easily.', o: ['so that', 'in order to', 'in case'], a: 0, w: 'Дальше подлежащее и <i>can</i> — <i>so that</i>.' },
   { p: 'We spoke quietly so as ___ (not / wake) the baby.', gap: ['not to wake'], w: 'Отрицательная цель — <i>so as not to</i>.' }
  ]
 },
 'b2-compadv': {
  rule: `<p>На A2 мы научились образовывать <i>bigger, more interesting, the best</i>. На B2 важно уметь <b>уточнять степень</b>: «намного», «чуть-чуть», «вдвое», «чем…, тем…».</p>
<h5>Усиление и ослабление</h5>
<div class="tbl"><table><tr><th>Смысл</th><th>Слова</th><th>Пример</th></tr>
<tr><td>намного</td><td>much, far, a lot, significantly, considerably</td><td><i>It’s <b>far</b> cheaper.</i></td></tr>
<tr><td>чуть-чуть</td><td>a bit, a little, slightly</td><td><i>She’s <b>slightly</b> older.</i></td></tr>
<tr><td>ещё (больше)</td><td>even, still</td><td><i>It’s <b>even</b> colder today.</i></td></tr>
<tr><td>с превосходной</td><td>by far, easily</td><td><i>It’s <b>by far</b> the best.</i></td></tr>
<tr><td>с исчисл. мн. ч.</td><td>many more, far more</td><td><i><b>many more</b> people</i> (<s>much more people</s>)</td></tr></table></div>
<p><b>very</b> со сравнительной степенью не используется: <s>very bigger</s> → <i>much bigger</i>.</p>
<h5>As … as</h5>
<span class="formula">(not) as + прилагательное / наречие + as</span>
<ul>
<li>равенство: <i>He’s <b>as tall as</b> his father.</i> Уточняем: <i><b>just</b> as, <b>nearly</b> as, <b>almost</b> as</i>.</li>
<li>неравенство: <i>It’s <b>not as / not so</b> expensive <b>as</b> I thought. It’s <b>not quite as</b> good.</i></li>
<li>во сколько раз: <i><b>twice as</b> fast <b>as</b>, <b>three times as</b> big <b>as</b></i> (или <i>three times bigger than</i>).</li>
<li>после <i>as / than</i> в разговоре — <i>me, him</i>: <i>taller than <b>me</b></i>; официально — <i>than <b>I am</b></i>.</li>
</ul>
<h5>Особые конструкции</h5>
<span class="formula">The + сравн. ст. …, the + сравн. ст. — чем…, тем…</span>
<p><i><b>The more</b> you practise, <b>the better</b> you get. <b>The sooner, the better.</b></i> <i>the</i> нужен в обеих частях.</p>
<span class="formula">сравн. ст. + and + сравн. ст. — всё более</span>
<p><i>It’s getting <b>colder and colder</b>. Life is becoming <b>more and more</b> expensive</i> (<s>more expensive and more expensive</s>).</p>
<h5>Наречия</h5>
<p>Сравниваются так же: <i>faster, more carefully, better, worse</i>: <i>She drives <b>more carefully than</b> I do.</i> Не <s>more fast</s> и не <s>carefullier</s>.</p>
<div class="note"><p><b>Запомните:</b> <i>much / far + bigger</i>, <i>by far + the biggest</i>, <i>twice as big as</i>.</p></div>`,
  ex: [
   ['The more I read about it, the less I understand.', 'Чем больше читаю об этом, тем меньше понимаю.'],
   ['This flat is far bigger than our old one, but only slightly more expensive.', 'Эта квартира намного больше старой, но лишь чуть дороже.'],
   ['The new train is twice as fast as the old one.', 'Новый поезд в два раза быстрее старого.']
  ],
  q: [
   { p: 'The earlier we leave, ___ traffic we’ll hit.', o: ['the less', 'less', 'the fewer'], a: 0, w: 'Во второй части тоже <i>the</i>; <i>traffic</i> неисчисляемое — <i>less</i>.' },
   { p: 'Today is ___ colder than yesterday.', o: ['much', 'very', 'more'], a: 0, w: 'Усиление сравнительной степени — <i>much</i>, не <i>very</i>.' },
   { p: 'This hotel is ___ expensive as the one we stayed in last year.', o: ['twice as', 'twice more', 'two times'], a: 0, w: 'Кратное сравнение — <i>twice as … as</i>.' },
   { p: 'Rents are getting ___ (high) and higher.', gap: ['higher'], w: 'Постепенный рост — сравн. ст. + <i>and</i> + сравн. ст.' }
  ]
 },
 'b2-phrasal': {
  rule: `<p><b>Phrasal verbs</b> (фразовые глаголы) — глагол + частица (<i>up, off, out, on, in, down…</i>) или предлог, которые вместе дают новое значение: <i>give up</i> — бросить, <i>look after</i> — заботиться. На B2 важно не только знать значения, но и правильно ставить <b>дополнение</b>.</p>
<h5>Четыре типа</h5>
<div class="tbl"><table><tr><th>Тип</th><th>Примеры</th><th>Порядок слов</th></tr>
<tr><td>без дополнения</td><td><i>break down, grow up, get up, take off</i></td><td><i>The car <b>broke down</b>.</i></td></tr>
<tr><td>разделяемые</td><td><i>turn off, put on, pick up, fill in, give up</i></td><td><i>turn off the light / turn the light off / turn <b>it</b> off</i></td></tr>
<tr><td>неразделяемые</td><td><i>look after, get over, come across, deal with</i></td><td><i>look after <b>her</b></i> (<s>look her after</s>)</td></tr>
<tr><td>из трёх частей</td><td><i>put up with, run out of, look forward to, get on with</i></td><td><i>put up with <b>it</b></i> — не разделяются</td></tr></table></div>
<h5>Правило местоимения</h5>
<p>У разделяемых глаголов <b>местоимение</b> (<i>it, them, her, me</i>) всегда стоит <b>между</b> глаголом и частицей: <s>turn off it</s> → <i>turn <b>it</b> off</i>, <s>pick up them</s> → <i>pick <b>them</b> up</i>. Длинное дополнение, наоборот, удобнее ставить после частицы: <i>pick up <b>the children from school</b></i>.</p>
<p>Какой глагол разделяемый, подскажет словарь: <i>turn <b>sth</b> off</i> — разделяемый, <i>look after <b>sb</b></i> — нет.</p>
<h5>Один глагол — несколько смыслов</h5>
<p><i>take off</i> — снять (одежду) и взлететь; <i>pick up</i> — поднять, забрать кого-то, «нахвататься» языка; <i>make up</i> — придумать, помириться, накраситься. Смысл определяем по контексту.</p>
<h5>Частые ошибки</h5>
<ul>
<li>в <i>look forward to, object to</i> частица <i>to</i> — предлог, дальше <b>-ing</b>: <i>I look forward to <b>hearing</b> from you</i> (<s>to hear</s>).</li>
<li>лишний предлог: <s>look after of the children</s> → <i>look after the children</i>.</li>
</ul>
<p>В официальном письме фразовый глагол часто заменяют однословным: <i>find out → discover, put off → postpone</i>.</p>
<div class="note"><p><b>Главное:</b> местоимение — в середину (<i>turn it off</i>); у неразделяемых и трёхчастных — после всего глагола (<i>look after it, put up with it</i>).</p></div>`,
  ex: [
   ['Could you turn it down a bit? I’m on the phone.', 'Сделай потише? Местоимение — между глаголом и частицей.'],
   ['Who’s going to look after the dog while we’re away?', 'Кто присмотрит за собакой? Глагол не разделяется.'],
   ['I can’t put up with this noise any longer.', 'Я больше не могу терпеть этот шум.']
  ],
  q: [
   { p: 'The music is too loud. Can you ___?', o: ['turn it down', 'turn down it', 'turn it'], a: 0, w: 'Местоимение — между глаголом и частицей.' },
   { p: 'It was a painful break-up, but she finally ___.', o: ['got over it', 'got it over', 'got over'], a: 0, w: '<i>get over</i> («пережить») не разделяется и требует дополнения.' },
   { p: 'I’m looking forward ___ you next month.', o: ['to seeing', 'to see', 'seeing'], a: 0, w: '<i>to</i> здесь предлог — дальше -ing.' },
   { p: 'Here’s the form. Please fill ___ in and send it back.', gap: ['it'], w: 'Местоимение — между глаголом и частицей: <i>fill it in</i>.' }
  ]
 }
};
LEVELS.find(l => l.id === 'b2').topics.forEach(t => { if (B2_LESSONS_X[t.id]) Object.assign(t, B2_LESSONS_X[t.id]); });

// Wish / If only / would rather: would rather is covered in the rule (levels.js); add an example.
{
const w = LEVELS.find(l => l.id === 'b2').topics.find(t => t.id === 'b2-wish');
w.ex.push(['I’d rather you didn’t tell anyone about this.', 'Я бы предпочла, чтобы ты никому об этом не говорил.']);
}

PASSES.b2.push(
  {k:'e',t:'b2-likely',parts:['He is','probable','to be late','again.'],a:1,fix:'likely',w:'<i>probable</i> не используется с to + V — нужно <i>likely</i>.'},
  {k:'t',t:'b2-whether',ru:'Я не уверен, стоит ли туда ехать.',o:['I’m not sure whether to go there.','I’m not sure if to go there.','I’m not sure whether go there.'],a:0,w:'Перед to + V — только <i>whether</i>.'},
  {k:'e',t:'b2-ppsvsc',parts:['I’ve been writing','five emails','since','lunch.'],a:0,fix:'I’ve written',w:'Есть количество — Present Perfect Simple.'},
  {k:'c',t:'b2-verbpat',p:'We regret ___ you that the flight has been cancelled.',o:['to inform','informing','inform'],a:0,w:'Официальное «с сожалением сообщаем» — <i>regret to do</i>.'},
  {k:'e',t:'b2-determ',parts:['Every','of the employees','received','a bonus.'],a:0,fix:'Each',w:'<i>every</i> не сочетается с <i>of</i> — <i>each of</i> или <i>every one of</i>.'},
  {k:'t',t:'b2-purpose',ru:'Возьми зонт на случай, если пойдёт дождь.',o:['Take an umbrella in case it rains.','Take an umbrella in case it will rain.','Take an umbrella if it will rain.'],a:0,w:'После <i>in case</i> — Present Simple, без <i>will</i>.'},
  {k:'e',t:'b2-compadv',parts:['The more','you practise,','more','confident you get.'],a:2,fix:'the more',w:'<i>the</i> нужен в обеих частях: <i>the more…, the more…</i>.'},
  {k:'t',t:'b2-phrasal',ru:'Кто присмотрит за детьми?',o:['Who will look after the children?','Who will look the children after?','Who will look after of the children?'],a:0,w:'<i>look after</i> не разделяется.'}
);
