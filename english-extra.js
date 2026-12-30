/* ============================================================
   АНГЛИЙСКИЙ «ЗВЕЗДОЧЁТА» — РАСШИРЕНИЕ ПО СОВРЕМЕННЫМ МЕТОДИКАМ
   ------------------------------------------------------------
   1. Ступень 4 (≈ 5 класс · ФГОС / Spotlight 5 + A2 Flyers):
      10 тем лексики + 10 тем грамматики с наводящими подсказками.
   2. Ступень 5 (≈ 6 класс · ФГОС / Spotlight 6 + A2+ / B1 Preliminary prep):
      8 тем лексики + 8 тем грамматики + 2 темы фонетики + 4 истории.
   3. Системная фонетика (Science of Reading — Phonics):
      4 темы для 3 класса + 2 темы для 5 класса + 2 темы для 6 класса.
   4. Интерактивные истории и диалоги (Comprehensible Input i+1):
      4 истории для 3 класса (A1) + 5 историй для 5 класса (A2) + 4 истории для 6 класса (A2+/B1).
   ============================================================ */

// Добавляем 4-ю (5 класс) и 5-ю (6 класс) ступени и уточняем подписи уровней CEFR
if (typeof EN_GRADES !== 'undefined') {
  EN_GRADES[0][2] = '≈ 2 кл · Pre-A1';
  EN_GRADES[1][2] = '≈ 3 кл · A1 Movers';
  EN_GRADES[2][2] = '≈ 4 кл · A1+';
  EN_GRADES.push([5, 'Ступень 4', '≈ 5 кл · A2 Flyers']);
  EN_GRADES.push([6, 'Ступень 5', '≈ 6 кл · A2+ / B1']);
}

/* ==================== 5 КЛАСС: ЛЕКСИКА (10 тем) ==================== */
if (typeof EN_LEX !== 'undefined') EN_LEX.push(
  {id:'school5',g:5,e:'🏫',ru:'Школьная жизнь и расписание',
   tpl:[['Our ___ starts at 9 o\'clock.','Наш … начинается в 9 часов.'],['We have a new ___ this year.','В этом году у нас новый …']],
   w:[
    ['timetable','📅','расписание уроков'],['break','🔔','перемена'],['uniform','👔','школьная форма'],
    ['subject','📘','учебный предмет'],['geography','🗺️','география'],['history','🏺','история'],
    ['canteen','🍽️','столовая'],['exam','📝','экзамен, контрольная'],['dictionary','📖','словарь'],['project','📊','проект']
   ]},
  {id:'travel5',g:5,e:'✈️',ru:'Путешествия и страны',
   tpl:[['Don\'t forget your ___!','Не забудь свой …!'],['We went on a great ___.','Мы отправились в отличное …']],
   w:[
    ['passport','🛂','паспорт'],['luggage','🧳','багаж'],['airport','🛫','аэропорт'],
    ['ticket','🎫','билет'],['souvenir','🎁','сувенир'],['tourist','📸','турист'],
    ['journey','🧭','путешествие'],['abroad','🌍','за границу'],['island','🏝️','остров'],['adventure','⛺','приключение']
   ]},
  {id:'home5',g:5,e:'🛋️',ru:'Уютный дом и интерьер',
   tpl:[['Put your clothes in the ___.','Положи одежду в …'],['My room is ___.','Моя комната …']],
   w:[
    ['wardrobe','🚪','шкаф для одежды'],['armchair','🛋️','кресло'],['carpet','🧶','ковёр'],
    ['mirror','🪞','зеркало'],['fridge','🧊','холодильник'],['cooker','🍳','плита'],
    ['balcony','🌿','балкон'],['upstairs','⬆️','наверху (на 2-м этаже)'],['downstairs','⬇️','внизу (на 1-м этаже)'],['furniture','🪑','мебель']
   ]},
  {id:'char5',g:5,e:'🌟',ru:'Характер и внешность',
   tpl:[['My best friend is very ___.','Мой лучший друг очень …'],['She has got ___.','У неё …']],
   w:[
    ['polite','🤝','вежливый'],['noisy','📢','шумный'],['caring','💛','заботливый'],
    ['sporty','🏅','спортивный'],['curious','🔎','любознательный'],['honest','✨','честный'],
    ['curly','➰','кудрявый'],['freckles','😊','веснушки'],['twins','👯','близнецы'],['neighbour','🏡','сосед']
   ]},
  {id:'wild5',g:5,e:'🦁',ru:'Дикая природа и животные',
   tpl:[['A tiger has got soft ___.','У тигра мягкий …'],['This animal lives in the ___.','Это животное живёт в …']],
   w:[
    ['wildlife','🌿','дикая природа'],['fur','🐻','мех, шерсть'],['feathers','🪶','перья'],
    ['wings','🦅','крылья'],['paws','🐾','лапы'],['beak','🦜','клюв'],
    ['dangerous','⚠️','опасный'],['endangered','🐼','вымирающий'],['jungle','🌴','джунгли'],['desert','🏜️','пустыня']
   ]},
  {id:'jobs5',g:5,e:'👨‍🔧',ru:'Профессии и дела',
   tpl:[['A ___ helps people every day.','… помогает людям каждый день.'],['He works as a ___.','Он работает …']],
   w:[
    ['mechanic','🔧','механик'],['baker','🥖','пекарь'],['waiter','🍽️','официант'],
    ['postman','📬','почтальон'],['nurse','🩺','медсестра'],['architect','📐','архитектор'],
    ['scientist','🔬','учёный'],['journalist','📰','журналист'],['repair','🛠️','чинить'],['deliver','📦','доставлять']
   ]},
  {id:'weather5',g:5,e:'⛈️',ru:'Погода и одежда по сезону',
   tpl:[['Take your ___ — it\'s raining!','Возьми свой … — идёт дождь!'],['Today it is ___.','Сегодня …']],
   w:[
    ['freezing','🥶','морозно, ледяной'],['boiling','🥵','очень жарко'],['foggy','🌫️','туманно'],
    ['stormy','⛈️','штормовая погода'],['forecast','📺','прогноз погоды'],['umbrella','☂️','зонт'],
    ['raincoat','🧥','дождевик'],['trainers','👟','кроссовки'],['hoodie','👕','толстовка с капюшоном'],['sunglasses','🕶️','солнечные очки']
   ]},
  {id:'food5',g:5,e:'🥗',ru:'Еда, рецепты и упаковка',
   tpl:[['This soup is really ___!','Этот суп действительно …!'],['Pass me a ___ of bread.','Передай мне … хлеба.']],
   w:[
    ['ingredients','🥕','ингредиенты'],['recipe','📜','рецепт'],['bowl','🥣','миска'],
    ['slice','🍕','ломтик, кусок'],['packet','📦','пачка'],['carton','🥛','коробка (сока/молока)'],
    ['delicious','😋','очень вкусный'],['healthy','🥗','полезный для здоровья'],['spicy','🌶️','острый'],['dessert','🍨','десерт']
   ]},
  {id:'city5',g:5,e:'🚦',ru:'Ориентирование в городе',
   tpl:[['Turn left at the ___.','Поверни налево у …'],['The shop is ___ the park.','Магазин … парка.']],
   w:[
    ['crossroads','✚','перекрёсток'],['traffic lights','🚦','светофор'],['pavement','🚶','тротуар'],
    ['chemist\'s','💊','аптека'],['bookshop','📚','книжный магазин'],['turn left','⬅️','повернуть налево'],
    ['turn right','➡️','повернуть направо'],['go straight','⬆️','идти прямо'],['opposite','↔️','напротив'],['corner','📐','угол']
   ]},
  {id:'tech5',g:5,e:'🎧',ru:'Хобби, технологии и досуг',
   tpl:[['I put on my ___ to listen to music.','Я надеваю …, чтобы слушать музыку.'],['We went ___ last summer.','Прошлым летом мы ездили …']],
   w:[
    ['headphones','🎧','наушники'],['screen','💻','экран'],['message','💬','сообщение'],
    ['website','🌐','сайт'],['board game','🎲','настольная игра'],['camping','⛺','поход с палатками'],
    ['hiking','🥾','пеший туризм'],['concert','🎸','концерт'],['exhibition','🖼️','выставка'],['competition','🏆','соревнование']
   ]}
);

/* ==================== 5 КЛАСС: ГРАММАТИКА (10 тем) ==================== */
if (typeof EN_GRAM !== 'undefined') EN_GRAM.push(
  {id:'g5-past-neg',g:5,e:'❓⏪',ru:'Past Simple: вопросы и отрицания',
   hint:'Посмотри: если в предложении уже есть did или didn\'t, нужно ли добавлять -ed к глаголу?',
   rule:['В вопросах и отрицаниях в прошлом используем помощник <b>did / didn\'t</b>.','Главный секрет: <b>did</b> уже показывает прошлое, поэтому сам глагол стоит в <b>1-й форме</b> (без -ed!): <b>Did</b> you <b>play</b>? She <b>didn\'t go</b>.'],
   ex:[['Did you watch the film yesterday? — Yes, I did.','Ты смотрел вчера фильм? — Да.'],['He didn\'t go to school on Sunday.','Он не ходил в школу в воскресенье.']],
   q:[
    ['___ you visit your grandma last weekend?','Did','Do','Were','Ты навещал бабушку в прошлые выходные?'],
    ['She ___ go to the park yesterday.','didn\'t','doesn\'t','wasn\'t','Вчера она не ходила в парк.'],
    ['Did Tom ___ football yesterday?','play','played','plays','Том играл вчера в футбол?'],
    ['We didn\'t ___ the new cartoon.','see','saw','seen','Мы не видели новый мультфильм.'],
    ['Where ___ you go last summer?','did','do','were','Куда ты ездил прошлым летом?'],
    ['Did they like the pizza? — Yes, they ___.','did','liked','were','Им понравилась пицца? — Да.'],
    ['I didn\'t ___ my homework late at night.','do','did','does','Я не делал уроки поздно ночью.']
   ],
   ord:[
    ['Did you play chess yesterday','Ты играл вчера в шахматы?'],
    ['She didn\'t go to the zoo','Она не ходила в зоопарк'],
    ['Where did they go last summer','Куда они ездили прошлым летом?']
   ]},

  {id:'g5-irreg',g:5,e:'⚡⏪',ru:'Главные неправильные глаголы',
   hint:'Это неправильный глагол — он не любит окончание -ed, а меняет свою форму целиком!',
   rule:['Многие частые глаголы в Past Simple меняются по-своему: <b>buy → bought</b>, <b>make → made</b>, <b>take → took</b>, <b>give → gave</b>, <b>write → wrote</b>, <b>find → found</b>, <b>come → came</b>, <b>drink → drank</b>.'],
   ex:[['Mum bought fresh apples.','Мама купила свежие яблоки.'],['I found a shiny coin!','Я нашёл блестящую монету!']],
   q:[
    ['Yesterday my dad ___ a new bike. (buy)','bought','buyed','buys','Вчера папа купил новый велосипед.'],
    ['She ___ a delicious cake for the party. (make)','made','maked','makes','Она испекла вкусный торт на праздник.'],
    ['We ___ lots of photos at the zoo. (take)','took','taked','taken','Мы сделали много фото в зоопарке.'],
    ['Tom ___ me a funny comic book. (give)','gave','gived','given','Том дал мне смешной комикс.'],
    ['I ___ a letter to my pen friend. (write)','wrote','writed','written','Я написал письмо другу по переписке.'],
    ['Look! I ___ my lost key! (find)','found','finded','find','Смотри! Я нашёл потерянный ключ!'],
    ['They ___ home at six o\'clock. (come)','came','comed','comes','Они пришли домой в шесть часов.'],
    ['He ___ a glass of orange juice. (drink)','drank','drinked','drunk','Он выпил стакан апельсинового сока.']
   ],
   ord:[
    ['We took many photos yesterday','Мы сделали много фото вчера'],
    ['Mum bought a big cake','Мама купила большой торт'],
    ['I found my lost pen','Я нашёл свою потерянную ручку']
   ]},

  {id:'g5-goingto',g:5,e:'🗓️',ru:'Планы на будущее: be going to',
   hint:'Кто собирается действовать? Выбери правильную связку am / is / are + going to.',
   rule:['Когда мы уже <b>запланировали</b> что-то сделать, говорим <b>am / is / are + going to + глагол</b>.','I <b>am going to</b> visit London. He <b>is going to</b> learn guitar. They <b>are going to</b> camp.'],
   ex:[['I am going to read this book tonight.','Я собираюсь почитать эту книгу сегодня вечером.'],['Are you going to play football?','Ты собираешься играть в футбол?']],
   q:[
    ['I ___ going to visit my cousin tomorrow.','am','is','are','Я собираюсь навестить двоюродного брата завтра.'],
    ['She ___ going to bake cookies.','is','am','are','Она собирается испечь печенье.'],
    ['We ___ going to travel by train.','are','is','am','Мы собираемся поехать на поезде.'],
    ['Look at those dark clouds! It is going to ___.','rain','raining','rained','Посмотри на тёмные тучи! Сейчас пойдёт дождь.'],
    ['___ you going to join our team?','Are','Is','Do','Ты собираешься присоединиться к нашей команде?'],
    ['He isn\'t ___ to watch TV tonight.','going','go','goes','Он не собирается смотреть телевизор вечером.']
   ],
   ord:[
    ['I am going to learn swimming','Я собираюсь научиться плавать'],
    ['We are going to visit London','Мы собираемся посетить Лондон'],
    ['Is she going to make pizza','Она собирается готовить пиццу?']
   ]},

  {id:'g5-will',g:5,e:'🔮',ru:'Будущее время: will / won\'t',
   hint:'С глаголом will всё просто: он одинаковый для всех лиц, а после него глагол без частицы to!',
   rule:['<b>will</b> — для предсказаний (I think it <b>will</b> snow) и быстрых решений прямо сейчас (I\'<b>ll</b> help you!).','Отрицание: <b>won\'t</b> (= will not). Вопрос: <b>Will</b> you come? — Yes, I <b>will</b>.'],
   ex:[['I think robots will help us at home.','Думаю, роботы будут помогать нам дома.'],['Don\'t worry, I won\'t be late!','Не волнуйся, я не опоздаю!']],
   q:[
    ['I think our team ___ win the match!','will','is','does','Думаю, наша команда выиграет матч!'],
    ['It\'s cold here. I ___ close the window.','will','am','going','Здесь холодно. Я закрою окно.'],
    ['I promise I ___ forget your birthday!','won\'t','don\'t','isn\'t','Обещаю, я не забуду твой день рождения!'],
    ['___ people live on Mars one day?','Will','Do','Are','Будут ли люди однажды жить на Марсе?'],
    ['She will ___ a great doctor.','be','is','to be','Она станет отличным врачом.'],
    ['Will it snow tomorrow? — No, it ___.','won\'t','willn\'t','doesn\'t','Завтра пойдёт снег? — Нет.']
   ],
   ord:[
    ['I will help you tomorrow','Я помогу тебе завтра'],
    ['It will be sunny tomorrow','Завтра будет солнечно'],
    ['Will you come to my party','Ты придёшь на мой праздник?']
   ]},

  {id:'g5-must',g:5,e:'🚦',ru:'Модальные: must, mustn\'t, should',
   hint:'Это строгое правило (must / mustn\'t) или добрый совет (should)?',
   rule:['<b>must</b> — строгое правило («обязан»). <b>mustn\'t</b> — строгий запрет («нельзя!»).','<b>should / shouldn\'t</b> — добрый совет («стоит / не стоит»). После них глагол без <b>to</b>!'],
   ex:[['You mustn\'t cross on red light.','Нельзя переходить на красный свет.'],['You should eat more fruit.','Тебе стоит есть больше фруктов.']],
   q:[
    ['You ___ run across the road! It\'s dangerous.','mustn\'t','must','should','Нельзя перебегать дорогу! Это опасно.'],
    ['You look tired. You ___ go to bed early.','should','mustn\'t','can\'t','Ты выглядишь уставшим. Тебе стоит лечь пораньше.'],
    ['In the library you ___ be quiet.','must','mustn\'t','shouldn\'t','В библиотеке нужно соблюдать тишину.'],
    ['You ___ eat too many sweets before dinner.','shouldn\'t','should','must','Не стоит есть слишком много конфет перед ужином.'],
    ['We must ___ our hands before meals.','wash','to wash','washing','Мы должны мыть руки перед едой.'],
    ['You ___ drop litter in the park.','mustn\'t','should','must','В парке нельзя мусорить.']
   ],
   ord:[
    ['You mustn\'t shout in class','Нельзя кричать в классе'],
    ['You should drink more water','Тебе стоит пить больше воды'],
    ['We must wear a uniform','Мы должны носить форму']
   ]},

  {id:'g5-super',g:5,e:'🏆',ru:'Превосходная степень (the biggest)',
   hint:'Перед превосходной степенью почти всегда стоит артикль the! А слово короткое или длинное?',
   rule:['«Самый-самый»: короткие слова — <b>the + -est</b> (the tall<b>est</b>, the bigg<b>est</b>).','Длинные слова — <b>the most</b> (the most interesting). Исключения: good → <b>the best</b>, bad → <b>the worst</b>.'],
   ex:[['The blue whale is the biggest animal.','Синий кит — самое большое животное.'],['This is the best day ever!','Это самый лучший день!']],
   q:[
    ['Mount Everest is ___ mountain in the world.','the highest','higher','highest','Эверест — самая высокая гора в мире.'],
    ['The cheetah is ___ animal on land.','the fastest','the most fast','faster','Гепард — самое быстрое животное на суше.'],
    ['This film is ___ one I have ever seen!','the most exciting','the excitingest','more exciting','Этот фильм — самый захватывающий из всех!'],
    ['Pizza is ___ food in the world for me!','the best','the goodest','better','Пицца — лучшая еда на свете для меня!'],
    ['Monday is ___ day for getting up early.','the worst','the baddest','worse','Понедельник — худший день для ранних подъёмов.'],
    ['Russia is ___ country in the world.','the largest','larger','the most large','Россия — самая большая страна в мире.']
   ],
   ord:[
    ['This is the best book','Это самая лучшая книга'],
    ['The Nile is the longest river','Нил — самая длинная река'],
    ['He is the tallest boy','Он самый высокий мальчик']
   ]},

  {id:'g5-pp',g:5,e:'🌍✨',ru:'Present Perfect (жизненный опыт)',
   hint:'Спрашиваем про опыт «когда-нибудь в жизни»? Нужен have/has + 3-я форма глагола!',
   rule:['<b>have / has + V3</b> — когда важен <b>опыт или результат к настоящему моменту</b> (не важно, когда именно).','Слова-маячки: <b>ever</b> (когда-нибудь), <b>never</b> (никогда), <b>already</b> (уже), <b>just</b> (только что), <b>yet</b> (ещё нет).'],
   ex:[['Have you ever been to London?','Ты когда-нибудь был в Лондоне?'],['I have already done my homework!','Я уже сделал уроки!']],
   q:[
    ['___ you ever seen a dolphin?','Have','Did','Are','Ты когда-нибудь видел дельфина?'],
    ['She ___ never eaten sushi.','has','have','is','Она никогда не пробовала суши.'],
    ['I have ___ finished my project!','already','yet','ever','Я уже закончил свой проект!'],
    ['Has Tom ___ to Paris?','been','went','go','Том бывал в Париже?'],
    ['We haven\'t watched this film ___.','yet','already','ever','Мы ещё не смотрели этот фильм.'],
    ['They ___ just arrived at the airport.','have','has','are','Они только что приехали в аэропорт.']
   ],
   ord:[
    ['Have you ever been abroad','Ты когда-нибудь был за границей?'],
    ['I have already done homework','Я уже сделал домашнюю работу'],
    ['She has never seen snow','Она никогда не видела снег']
   ]},

  {id:'g5-pastcont',g:5,e:'🎞️',ru:'Past Continuous (действие в процессе в прошлом)',
   hint:'Действие длилось в конкретный момент в прошлом (вчера в 5 часов) — берём was / were + глагол с -ing!',
   rule:['<b>was / were + глагол-ing</b> показывает, что происходило <b>в конкретный момент в прошлом</b>.','I / he / she / it <b>was</b> reading. You / we / they <b>were</b> playing.'],
   ex:[['At 5 o\'clock yesterday I was doing my homework.','Вчера в 5 часов я делал уроки.'],['While we were walking, it started to rain.','Пока мы гуляли, пошёл дождь.']],
   q:[
    ['At 7 p.m. yesterday I ___ reading a book.','was','were','am','Вчера в 7 вечера я читал книгу.'],
    ['They ___ playing chess when Mum came home.','were','was','are','Они играли в шахматы, когда мама пришла домой.'],
    ['She was ___ to music all evening.','listening','listened','listen','Она слушала музыку весь вечер.'],
    ['What ___ you doing at 4 o\'clock?','were','was','did','Что ты делал в 4 часа?'],
    ['The sun ___ shining brightly in the morning.','was','were','is','Утром ярко светило солнце.'],
    ['We were ___ a snowman when the bell rang.','making','made','make','Мы лепили снеговика, когда прозвенел звонок.']
   ],
   ord:[
    ['I was reading at five','Я читал в пять часов'],
    ['They were playing in snow','Они играли в снегу'],
    ['What were you doing yesterday','Что ты делал вчера?']
   ]},

  {id:'g5-quant',g:5,e:'🧭🧺',ru:'A few / a little и предлоги направления',
   hint:'Можно ли посчитать предмет по штукам? Если да — a few, если нет (жидкость, время) — a little.',
   rule:['<b>a few</b> = несколько (с исчисляемыми: a few apples). <b>a little</b> = немного (с неисчисляемыми: a little milk).','Направления: <b>across</b> (через дорогу), <b>through</b> (сквозь лес/туннель), <b>along</b> (вдоль улицы), <b>past</b> (мимо).'],
   ex:[['Add a little salt and a few tomatoes.','Добавь немного соли и несколько помидоров.'],['Walk across the bridge!','Перейди через мост!']],
   q:[
    ['I have got ___ good friends at school.','a few','a little','much','У меня в школе несколько хороших друзей.'],
    ['Can I have ___ sugar in my tea?','a little','a few','many','Можно мне немного сахара в чай?'],
    ['Walk ___ the street and turn left.','along','between','under','Иди вдоль улицы и поверни налево.'],
    ['The train went ___ the long tunnel.','through','on','at','Поезд проехал сквозь длинный туннель.'],
    ['Be careful when you go ___ the road!','across','through','in','Будь осторожен, когда переходишь дорогу!'],
    ['There are only ___ cookies left.','a few','a little','much','Осталось всего несколько печенек.']
   ],
   ord:[
    ['I have a few stickers','У меня есть несколько наклеек'],
    ['Walk along the main street','Иди вдоль главной улицы'],
    ['Give me a little water','Дай мне немного воды']
   ]},

  {id:'g5-chunks',g:5,e:'🧩💬',ru:'Устойчивые выражения (Lexical Chunks)',
   hint:'В английском слова дружат парами — запоминаем целую связку сразу!',
   rule:['<b>do</b> homework / sport / your best, но <b>make</b> a mistake / a cake / friends.','Предлоги с увлечениями: <b>good at</b> (хорош в), <b>interested in</b> (интересуюсь), <b>fond of / keen on</b> (увлекаюсь).'],
   ex:[['Don\'t be afraid to make a mistake!','Не бойся сделать ошибку!'],['She is very good at maths.','Она очень сильна в математике.']],
   q:[
    ['Every day I ___ my homework after lunch.','do','make','take','Каждый день я делаю уроки после обеда.'],
    ['It\'s okay to ___ a mistake when you learn!','make','do','go','Ошибаться во время учёбы — это нормально!'],
    ['My brother is very good ___ chess.','at','in','on','Мой брат очень хорошо играет в шахматы.'],
    ['Are you interested ___ space and stars?','in','at','of','Ты интересуешься космосом и звёздами?'],
    ['Let\'s ___ friends!','make','do','have','Давай подружимся!'],
    ['I am keen ___ playing football.','on','in','to','Я увлекаюсь футболом.']
   ],
   ord:[
    ['I am good at English','Я хорош в английском'],
    ['She is interested in science','Она интересуется наукой'],
    ['Don\'t make a silly mistake','Не делай глупую ошибку']
   ]}
);

/* ==================== СИСТЕМНАЯ ФОНЕТИКА (SCIENCE OF READING) ==================== */
const EN_PHONICS = [
  {id:'ph-short',g:3,e:'🐱',ru:'Закрытый слог: короткие гласные',
   rule:'Когда гласная зажата между согласными (CVC), она звучит коротко: <b>a</b> [æ] cat, <b>e</b> [e] pen, <b>i</b> [ɪ] pig, <b>o</b> [ɒ] dog, <b>u</b> [ʌ] sun.',
   pairs:[
    ['cat','[kæt]','кот','🐱','a'],['pen','[pen]','ручка','🖊️','e'],
    ['pig','[pɪɡ]','поросёнок','🐷','i'],['dog','[dɒɡ]','собака','🐶','o'],
    ['sun','[sʌn]','солнце','☀️','u'],['bus','[bʌs]','автобус','🚌','u']
   ],
   q:[
    {ask:'Послушай и выбери слово',hear:'cat',a:'cat',o:['cat','cut','cot']},
    {ask:'Послушай и выбери слово',hear:'pen',a:'pen',o:['pen','pan','pin']},
    {ask:'Послушай и выбери слово',hear:'pig',a:'pig',o:['pig','peg','pug']},
    {ask:'Послушай и выбери слово',hear:'dog',a:'dog',o:['dog','dig','dug']},
    {ask:'В каком слове короткий звук [ʌ] как в sun?',hear:'bus',a:'bus',o:['bus','box','bed']},
    {ask:'В каком слове короткий звук [æ] как в cat?',hear:'hat',a:'hat',o:['hat','hot','hit']}
   ]},
  {id:'ph-magice',g:3,e:'🪄',ru:'Волшебная немая E (Magic E)',
   rule:'Буква <b>e</b> на конце слова сама молчит, но отдаёт силу гласной перед ней — и та читается как в алфавите! <b>hat → hate</b>, <b>kit → kite</b>, <b>hop → hope</b>.',
   pairs:[
    ['cake','[keɪk]','торт (a → [eɪ])','🍰','a_e'],['kite','[kaɪt]','воздушный змей (i → [aɪ])','🪁','i_e'],
    ['nose','[nəʊz]','нос (o → [əʊ])','👃','o_e'],['cube','[kjuːb]','куб (u → [juː])','🧊','u_e'],
    ['bike','[baɪk]','велосипед','🚲','i_e'],['name','[neɪm]','имя','📛','a_e']
   ],
   q:[
    {ask:'Послушай пару: какое слово ты слышишь?',hear:'kite',a:'kite',o:['kite','kit','cat']},
    {ask:'Послушай и выбери слово с волшебной E',hear:'cake',a:'cake',o:['cake','cat','cap']},
    {ask:'Послушай: это hop или hope?',hear:'hope',a:'hope',o:['hope','hop','hat']},
    {ask:'Послушай: это bike или big?',hear:'bike',a:'bike',o:['bike','big','back']},
    {ask:'В каком слове буква A читается как [eɪ]?',hear:'name',a:'name',o:['name','map','bag']},
    {ask:'В каком слове буква O читается как [əʊ]?',hear:'nose',a:'nose',o:['nose','dog','box']}
   ]},
  {id:'ph-digraphs',g:3,e:'🐚',ru:'Дружные пары: sh, ch, th, ph',
   rule:'Две согласные вместе дают один особый звук: <b>sh</b> = [ʃ] (ш), <b>ch</b> = [tʃ] (ч), <b>th</b> = [θ/ð] (язык между зубами!), <b>ph</b> = [f] (ф).',
   pairs:[
    ['ship','[ʃɪp]','корабль','🚢','sh'],['cheese','[tʃiːz]','сыр','🧀','ch'],
    ['three','[θriː]','три','3️⃣','th'],['photo','[ˈfəʊtəʊ]','фото','📷','ph'],
    ['fish','[fɪʃ]','рыба','🐟','sh'],['chair','[tʃeə]','стул','🪑','ch']
   ],
   q:[
    {ask:'Послушай: слово начинается на sh или ch?',hear:'ship',a:'ship',o:['ship','chip','sip']},
    {ask:'Послушай и выбери верное слово',hear:'cheese',a:'cheese',o:['cheese','she','sees']},
    {ask:'Послушай: где звук [θ] (th)?',hear:'three',a:'three',o:['three','tree','free']},
    {ask:'Какая пара букв даёт звук [f] в слове photo?',hear:'photo',a:'ph',o:['ph','sh','th']},
    {ask:'Послушай и выбери слово',hear:'chair',a:'chair',o:['chair','share','care']},
    {ask:'Послушай и выбери слово',hear:'fish',a:'fish',o:['fish','dish','rich']}
   ]},
  {id:'ph-vowels',g:3,e:'🐑',ru:'Долгие гласные: ee, ea, oo, ai',
   rule:'Когда две гласные идут вместе: <b>ee / ea</b> обычно дают долгий [iː] (sheep, tea), <b>oo</b> даёт [uː] или [ʊ] (moon, book), <b>ai</b> даёт [eɪ] (rain).',
   pairs:[
    ['sheep','[ʃiːp]','овца (долгий [iː])','🐑','ee'],['tea','[tiː]','чай','🍵','ea'],
    ['moon','[muːn]','луна','🌙','oo'],['book','[bʊk]','книга','📖','oo'],
    ['rain','[reɪn]','дождь','🌧️','ai'],['train','[treɪn]','поезд','🚆','ai']
   ],
   q:[
    {ask:'Внимание на длину звука! Это ship или sheep?',hear:'sheep',a:'sheep',o:['sheep','ship','shop']},
    {ask:'Послушай и выбери слово',hear:'train',a:'train',o:['train','tree','try']},
    {ask:'Послушай и выбери слово',hear:'moon',a:'moon',o:['moon','man','men']},
    {ask:'В каком слове есть долгий звук [iː]?',hear:'tea',a:'tea',o:['tea','ten','top']},
    {ask:'Послушай и выбери слово',hear:'rain',a:'rain',o:['rain','run','red']},
    {ask:'Послушай и выбери слово',hear:'book',a:'book',o:['book','back','bike']}
   ]},
  {id:'ph-silent',g:5,e:'🤫',ru:'Непроизносимые буквы: kn, wr, gh, mb',
   rule:'В английском есть «тихие» буквы, которые пишутся, но НЕ читаются: <b>kn</b>ow (k молчит), <b>wr</b>ite (w молчит), ni<b>gh</b>t (gh молчит), cli<b>mb</b> (b молчит).',
   pairs:[
    ['know','[nəʊ]','знать (k молчит)','🧠','kn'],['knee','[niː]','колено','🦵','kn'],
    ['write','[raɪt]','писать (w молчит)','✍️','wr'],['night','[naɪt]','ночь (gh молчит)','🌙','gh'],
    ['climb','[klaɪm]','лазать (b молчит)','🧗','mb'],['island','[ˈaɪlənd]','остров (s молчит)','🏝️','s']
   ],
   q:[
    {ask:'Послушай и выбери слово с немой буквой K',hear:'know',a:'know',o:['know','now','new']},
    {ask:'Послушай и выбери верное написание',hear:'write',a:'write',o:['write','white','wait']},
    {ask:'Какая буква НЕ читается в слове island?',hear:'island',a:'s',o:['s','l','d']},
    {ask:'Послушай и выбери слово',hear:'climb',a:'climb',o:['climb','clap','club']},
    {ask:'Послушай и выбери слово',hear:'night',a:'night',o:['night','neat','net']},
    {ask:'Послушай: где немая буква K?',hear:'knee',a:'knee',o:['knee','key','new']}
   ]},
  {id:'ph-tion',g:5,e:'🎓',ru:'Суффиксы -tion, -ture, -ous (5 класс)',
   rule:'Длинные слова читаются легко, если знать хвостики: <b>-tion</b> = [ʃn] (station), <b>-ture</b> = [tʃə] (adventure), <b>-ous</b> = [əs] (famous, dangerous).',
   pairs:[
    ['station','[ˈsteɪʃn]','станция','🚉','tion'],['competition','[ˌkɒmpəˈtɪʃn]','соревнование','🏆','tion'],
    ['adventure','[ədˈventʃə]','приключение','🧭','ture'],['picture','[ˈpɪktʃə]','картина','🖼️','ture'],
    ['famous','[ˈfeɪməs]','знаменитый','⭐','ous'],['dangerous','[ˈdeɪndʒərəs]','опасный','⚠️','ous']
   ],
   q:[
    {ask:'Послушай и выбери слово',hear:'adventure',a:'adventure',o:['adventure','animal','airport']},
    {ask:'Как читается окончание -tion в слове station?',hear:'station',a:'[ʃn] (шн)',o:['[ʃn] (шн)','[tiːɒn] (тион)','[sən] (сон)']},
    {ask:'Послушай и выбери слово',hear:'dangerous',a:'dangerous',o:['dangerous','delicious','different']},
    {ask:'Послушай и выбери слово',hear:'picture',a:'picture',o:['picture','pizza','picnic']},
    {ask:'Послушай и выбери слово',hear:'competition',a:'competition',o:['competition','computer','company']},
    {ask:'Послушай и выбери слово',hear:'famous',a:'famous',o:['famous','family','farmer']}
   ]}
];

/* ==================== ИНТЕРАКТИВНЫЕ ИСТОРИИ (COMPREHENSIBLE INPUT i+1) ==================== */
const EN_STORIES = [
  /* ---------- 3 класс (A1 Movers) ---------- */
  {id:'st3-pet',g:3,e:'🐶',title:'A New Puppy',ru:'Новый щенок',level:'A1 Movers',
   lines:[
    ['👧 Mia','Look, Ben! I have got a new puppy!','Смотри, Бен! У меня появился новый щенок!'],
    ['👦 Ben','Wow! He is so small and funny! What is his name?','Ух ты! Он такой маленький и смешной! Как его зовут?'],
    ['👧 Mia','His name is Max. He has got brown ears and a white tail.','Его зовут Макс. У него коричневые уши и белый хвост.'],
    ['👦 Ben','Can he jump and run fast?','Он умеет прыгать и быстро бегать?'],
    ['👧 Mia','Yes, he can! Every morning we walk in the park together.','Да, умеет! Каждое утро мы вместе гуляем в парке.']
   ],
   qs:[
    {ask:'What is the puppy\'s name?',ru:'Как зовут щенка?',a:'Max',o:['Max','Ben','Sam']},
    {ask:'What colour are Max\'s ears?',ru:'Какого цвета уши у Макса?',a:'brown',o:['brown','white','black']},
    {ask:'Where do Mia and Max walk every morning?',ru:'Где Мия и Макс гуляют каждое утро?',a:'in the park',o:['in the park','at school','in the kitchen']}
   ]},
  {id:'st3-school',g:3,e:'🎒',title:'Ready for School',ru:'Сборы в школу',level:'A1 Movers',
   lines:[
    ['👩 Mum','Wake up, Leo! Today is Monday. It is seven o\'clock!','Просыпайся, Лео! Сегодня понедельник. Уже семь часов!'],
    ['👦 Leo','Good morning, Mum! Have we got maths today?','Доброе утро, мама! У нас сегодня есть математика?'],
    ['👩 Mum','Yes, maths, English and art. Put your pencils in your pencil case!','Да, математика, английский и рисование. Положи карандаши в пенал!'],
    ['👦 Leo','Great! Art is my favourite subject. Where is my rubber?','Отлично! Рисование — мой любимый предмет. Где мой ластик?'],
    ['👩 Mum','Look! It is under your desk. Let\'s have breakfast!','Смотри! Он под твоим столом. Пойдём завтракать!']
   ],
   qs:[
    {ask:'What day is it today?',ru:'Какой сегодня день недели?',a:'Monday',o:['Monday','Sunday','Friday']},
    {ask:'What is Leo\'s favourite subject?',ru:'Какой любимый предмет у Лео?',a:'art',o:['art','PE','music']},
    {ask:'Where is Leo\'s rubber?',ru:'Где лежит ластик Лео?',a:'under the desk',o:['under the desk','in the bag','on the bed']}
   ]},
  {id:'st3-weather',g:3,e:'🌤️',title:'Picnic in the Park',ru:'Пикник в парке',level:'A1 Movers',
   lines:[
    ['👧 Kate','It is warm and sunny today! Let\'s go to the park!','Сегодня тепло и солнечно! Пойдём в парк!'],
    ['👦 Sam','Good idea! Look, the birds are singing in the trees.','Отличная идея! Смотри, птицы поют на деревьях.'],
    ['👧 Kate','I have got sandwiches, apples and orange juice in my basket.','У меня в корзинке сэндвичи, яблоки и апельсиновый сок.'],
    ['👦 Sam','And I have got a ball. Look! That dog is running after our ball!','А у меня есть мяч. Смотри! Та собака бежит за нашим мячом!'],
    ['👧 Kate','Haha! He wants to play football with us!','Ха-ха! Она хочет поиграть с нами в футбол!']
   ],
   qs:[
    {ask:'What is the weather like today?',ru:'Какая сегодня погода?',a:'warm and sunny',o:['warm and sunny','cold and snowy','rainy and windy']},
    {ask:'What juice has Kate got?',ru:'Какой сок у Кати?',a:'orange juice',o:['orange juice','apple juice','milk']},
    {ask:'What is the dog doing?',ru:'Что делает собака прямо сейчас?',a:'running after the ball',o:['running after the ball','sleeping under a tree','eating apples']}
   ]},
  {id:'st3-bday',g:3,e:'🎂',title:'A Birthday Surprise',ru:'Сюрприз на день рождения',level:'A1 Movers',
   lines:[
    ['👦 Dan','My birthday is in May! I am nine today!','Мой день рождения в мае! Мне сегодня девять!'],
    ['👧 Lily','Happy birthday, Dan! This big box is for you.','С днём рождения, Дэн! Эта большая коробка для тебя.'],
    ['👦 Dan','Thank you! Oh, there is a red robot inside!','Спасибо! Ого, внутри красный робот!'],
    ['👧 Lily','Can it walk and talk?','Он умеет ходить и говорить?'],
    ['👦 Dan','Yes! Look, it says "Hello!" I am so happy!','Да! Смотри, он говорит «Привет!» Я так счастлив!']
   ],
   qs:[
    {ask:'How old is Dan today?',ru:'Сколько лет исполнилось Дэну?',a:'nine',o:['nine','eight','ten']},
    {ask:'When is Dan\'s birthday?',ru:'Когда у Дэна день рождения?',a:'in May',o:['in May','in winter','in October']},
    {ask:'What is inside the big box?',ru:'Что внутри большой коробки?',a:'a red robot',o:['a red robot','a teddy bear','a blue bike']}
   ]},

  /* ---------- 5 класс (A2 Flyers) ---------- */
  {id:'st5-trip',g:5,e:'✈️',title:'A Trip to London',ru:'Поездка в Лондон',level:'A2 Flyers',
   lines:[
    ['👧 Anna','Did you enjoy your trip to London last summer, Max?','Макс, тебе понравилась поездка в Лондон прошлым летом?'],
    ['👦 Max','Yes, it was the best holiday ever! We flew there by plane.','Да, это были лучшие каникулы! Мы полетели туда на самолёте.'],
    ['👧 Anna','What did you see? Did you visit the London Eye?','Что вы видели? Вы катались на Лондонском глазу?'],
    ['👦 Max','We did! From the top, the red buses looked like tiny toys.','Да! Сверху красные автобусы выглядели как крошечные игрушки.'],
    ['👧 Anna','Did you buy any souvenirs?','Ты купил какие-нибудь сувениры?'],
    ['👦 Max','Sure! I bought a cool fridge magnet and a book about dinosaurs for you!','Конечно! Я купил классный магнит на холодильник и книгу о динозаврах для тебя!']
   ],
   qs:[
    {ask:'How did Max travel to London?',ru:'На чём Макс добрался до Лондона?',a:'by plane',o:['by plane','by train','by ship']},
    {ask:'What did the red buses look like from the London Eye?',ru:'На что были похожи автобусы сверху?',a:'tiny toys',o:['tiny toys','big elephants','fast rockets']},
    {ask:'What souvenir did Max buy for Anna?',ru:'Какой сувенир Макс купил для Анны?',a:'a book about dinosaurs',o:['a book about dinosaurs','a red umbrella','a London T-shirt']}
   ]},
  {id:'st5-future',g:5,e:'⛺',title:'Weekend Plans',ru:'Планы на выходные',level:'A2 Flyers',
   lines:[
    ['👦 Alex','What are you going to do this weekend, Sofi?','Софи, что ты собираешься делать в эти выходные?'],
    ['👧 Sofi','My family is going to go camping near the lake!','Моя семья собирается поехать с палатками к озеру!'],
    ['👦 Alex','Sounds awesome! Have you checked the weather forecast?','Звучит круто! Вы проверили прогноз погоды?'],
    ['👧 Sofi','Yes, Saturday will be warm, but it might rain on Sunday morning.','Да, в субботу будет тепло, но утром в воскресенье может пойти дождь.'],
    ['👦 Alex','Then you should take a raincoat and warm trainers!','Тогда тебе стоит взять дождевик и тёплые кроссовки!'],
    ['👧 Sofi','Good tip! I won\'t forget my headphones and a board game either.','Хороший совет! Я ещё не забуду наушники и настольную игру.']
   ],
   qs:[
    {ask:'What is Sofi\'s family going to do?',ru:'Что собирается делать семья Софи?',a:'go camping near the lake',o:['go camping near the lake','visit a museum','fly abroad']},
    {ask:'What might happen on Sunday morning?',ru:'Что может случиться утром в воскресенье?',a:'it might rain',o:['it might rain','it will snow','it will be boiling hot']},
    {ask:'What does Alex advise Sofi to take?',ru:'Что Алекс советует взять Софи?',a:'a raincoat and trainers',o:['a raincoat and trainers','sunglasses and a kite','a dictionary and a map']}
   ]},
  {id:'st5-chef',g:5,e:'🥗',title:'The Secret Recipe',ru:'Секретный рецепт',level:'A2 Flyers',
   lines:[
    ['👦 Tim','Mum, let\'s make a healthy fruit salad for dessert!','Мама, давай сделаем полезный фруктовый салат на десерт!'],
    ['👩 Mum','Great! First, you must wash all the ingredients carefully.','Отлично! Сначала нужно тщательно помыть все ингредиенты.'],
    ['👦 Tim','Done! How many bananas should I slice?','Готово! Сколько бананов мне нарезать?'],
    ['👩 Mum','Just a few — two bananas, one apple and a little yoghurt.','Всего несколько — два банана, одно яблоко и немного йогурта.'],
    ['👦 Tim','Can we add a carton of ice cream too?','А можно добавить ещё коробку мороженого?'],
    ['👩 Mum','Haha, just a little! Remember, we want a healthy dessert!','Ха-ха, совсем чуть-чуть! Помни, мы хотим полезный десерт!']
   ],
   qs:[
    {ask:'What must Tim do first?',ru:'Что Тим должен сделать в первую очередь?',a:'wash all the ingredients',o:['wash all the ingredients','eat the ice cream','buy a recipe book']},
    {ask:'How much yoghurt do they need?',ru:'Сколько йогурта им нужно?',a:'a little yoghurt',o:['a little yoghurt','a few yoghurts','three cartons']},
    {ask:'Why does Mum say "just a little ice cream"?',ru:'Почему мама разрешает только чуть-чуть мороженого?',a:'because they want a healthy dessert',o:['because they want a healthy dessert','because the fridge is broken','because Tim doesn\'t like it']}
   ]},
  {id:'st5-detective',g:5,e:'🔍',title:'The Missing Backpack',ru:'Пропавший рюкзак',level:'A2 Flyers',
   lines:[
    ['👧 Liza','Oh no! I can\'t find my backpack!','О нет! Я не могу найти свой рюкзак!'],
    ['👦 Nick','Don\'t panic. What were you doing at three o\'clock?','Не паникуй. Что ты делала в три часа?'],
    ['👧 Liza','I was walking past the bookshop and looking at the new comics.','Я шла мимо книжного магазина и рассматривала новые комиксы.'],
    ['👦 Nick','And then? Where did you go after the crossroads?','А потом? Куда ты пошла после перекрёстка?'],
    ['👧 Liza','I turned left at the traffic lights and sat on a bench opposite the chemist\'s!','Я повернула налево у светофора и села на скамейку напротив аптеки!'],
    ['👦 Nick','Aha! Let\'s go straight there — I bet it\'s still waiting on the bench!','Ага! Идём прямо туда — спорю, он всё ещё ждёт на скамейке!']
   ],
   qs:[
    {ask:'What was Liza doing at three o\'clock?',ru:'Что Лиза делала в три часа?',a:'walking past the bookshop',o:['walking past the bookshop','sleeping at home','eating in the canteen']},
    {ask:'Where did Liza turn left?',ru:'Где Лиза повернула налево?',a:'at the traffic lights',o:['at the traffic lights','at the airport','inside the library']},
    {ask:'Where do they think the backpack is?',ru:'Где, по их мнению, лежит рюкзак?',a:'on a bench opposite the chemist\'s',o:['on a bench opposite the chemist\'s','inside the bookshop','at school']}
   ]},
  {id:'st5-ever',g:5,e:'🌍',title:'Have You Ever...?',ru:'Ты когда-нибудь...?',level:'A2 Flyers',
   lines:[
    ['👦 Dan','Have you ever seen a wild dolphin, Eva?','Ева, ты когда-нибудь видела дикого дельфина?'],
    ['👧 Eva','Yes, I have! Last year we went to the sea and three dolphins swam near our boat!','Да! В прошлом году мы ездили на море, и три дельфина проплыли рядом с нашей лодкой!'],
    ['👦 Dan','Lucky you! I have never seen a dolphin, but I have already climbed a real mountain!','Везёт тебе! Я никогда не видел дельфина, но уже взбирался на настоящую гору!'],
    ['👧 Eva','Wow! Wasn\'t it dangerous?','Вау! Разве это не было опасно?'],
    ['👦 Dan','Not at all! We had a guide. The view from the top was the most amazing thing ever!','Вовсе нет! С нами был гид. Вид с вершины был самым потрясающим на свете!'],
    ['👧 Eva','I haven\'t tried hiking yet, but I\'m really keen on trying it next summer!','Я ещё не пробовала походы в горы, но очень хочу попробовать следующим летом!']
   ],
   qs:[
    {ask:'Has Eva ever seen a wild dolphin?',ru:'Видела ли Ева когда-нибудь дикого дельфина?',a:'Yes, she has',o:['Yes, she has','No, she hasn\'t','She doesn\'t know']},
    {ask:'What has Dan already done?',ru:'Что Дэн уже сделал в своей жизни?',a:'climbed a real mountain',o:['climbed a real mountain','swum with sharks','flown to Mars']},
    {ask:'What is Eva keen on trying next summer?',ru:'Что Ева хочет попробовать следующим летом?',a:'hiking',o:['hiking','cooking','skating']}
   ]}
];

/* ==================== 6 КЛАСС: ЛЕКСИКА (8 тем · Spotlight 6 + A2+/B1) ==================== */
if (typeof EN_LEX !== 'undefined') EN_LEX.push(
  {id:'family6',g:6,e:'🪪',ru:'Личность, характер и документы',
   tpl:[['My new classmate is very ___.','Мой новый одноклассник очень …'],['Write down your ___ on the form.','Запиши свой … в анкете.']],
   w:[
    ['nationality','🌍','национальность'],['postcode','📮','почтовый индекс'],['address','🏠','адрес'],
    ['relative','👨‍👩‍👧','родственник'],['appearance','🪞','внешность'],['confident','💪','уверенный в себе'],
    ['patient','🧘','терпеливый'],['generous','🎁','щедрый'],['cheerful','😄','жизнерадостный'],['reliable','🤝','надёжный']
   ]},
  {id:'city6',g:6,e:'🚇',ru:'Город, транспорт и безопасность',
   tpl:[['Always wear a ___ in the car.','Всегда пристёгивай … в машине.'],['Cross the road at the ___.','Переходи дорогу по …']],
   w:[
    ['pedestrian','🚶','пешеход'],['zebra crossing','🦓','пешеходный переход'],['seatbelt','🪢','ремень безопасности'],
    ['helmet','🪖','шлем'],['parking','🅿️','парковка'],['speed limit','🚦','ограничение скорости'],
    ['roundabout','🔄','круговое движение'],['platform','🚉','платформа (на вокзале)'],['underground','🚇','метро'],['passenger','🧳','пассажир']
   ]},
  {id:'daily6',g:6,e:'🎬',ru:'Кино, медиа и увлечения',
   tpl:[['Last night we watched an exciting ___.','Вчера вечером мы смотрели захватывающий …'],['The ___ clapped loudly at the end.','… громко аплодировала в конце.']],
   w:[
    ['documentary','🎥','документальный фильм'],['comedy','😂','комедия'],['thriller','🕵️','триллер'],
    ['episode','📺','серия, эпизод'],['subtitles','💬','субтитры'],['photography','📷','фотография'],
    ['journal','📓','дневник, журнал'],['review','⭐','отзыв, рецензия'],['audience','👏','зрители, публика'],['director','🎬','режиссёр']
   ]},
  {id:'festivals6',g:6,e:'🎆',ru:'Праздники и традиции мира',
   tpl:[['At midnight we watched the ___.','В полночь мы смотрели …'],['People ___ their homes with lights.','Люди … свои дома огнями.']],
   w:[
    ['celebration','🎉','празднование'],['fireworks','🎆','фейерверк'],['parade','🎺','парад'],
    ['costume','🎭','костюм'],['lantern','🏮','фонарик'],['tradition','📜','традиция'],
    ['invitation','✉️','приглашение'],['decorate','🎄','украшать'],['exchange','🔄','обмениваться'],['custom','🌍','обычай']
   ]},
  {id:'games6',g:6,e:'🏅',ru:'Спорт, турниры и командный дух',
   tpl:[['Our school team won the ___.','Наша школьная команда выиграла …'],['Good ___ helps you win the game.','Хорошая … помогает победить в игре.']],
   w:[
    ['tournament','🏆','турнир'],['opponent','⚔️','соперник'],['referee','🟨','судья (в спорте)'],
    ['champion','🥇','чемпион'],['score','🔢','счёт в игре'],['tactics','🧠','тактика'],
    ['practice','🏃','тренировка'],['equipment','🎽','снаряжение'],['stadium','🏟️','стадион'],['medal','🏅','медаль']
   ]},
  {id:'history6',g:6,e:'🏛️',ru:'История, открытия и изобретения',
   tpl:[['Scientists ___ a new planet last year.','Учёные … новую планету в прошлом году.'],['We visited the ___ ruins in Greece.','Мы посетили … руины в Греции.']],
   w:[
    ['invention','💡','изобретение'],['explorer','🧭','исследователь, путешественник'],['century','⏳','век, столетие'],
    ['ancient','🏺','древний'],['ruins','🏛️','руины'],['treasure','💎','сокровище'],
    ['empire','👑','империя'],['discover','🔭','открывать (новое)'],['create','🛠️','создавать'],['museum','🖼️','музей']
   ]},
  {id:'health6',g:6,e:'🩺',ru:'Здоровье, режим и самочувствие',
   tpl:[['Stay in bed if you have a ___.','Оставайся в постели, если у тебя …'],['A ___ diet gives you lots of power.','… питание даёт тебе много сил.']],
   w:[
    ['temperature','🌡️','температура'],['headache','🤕','головная боль'],['sore throat','🧣','боль в горле'],
    ['medicine','💊','лекарство'],['vitamin','🍊','витамин'],['exercise','🏋️','физические упражнения'],
    ['stretch','🤸','растягиваться'],['recover','💚','выздоравливать'],['energy','⚡','энергия'],['balanced','🥗','сбалансированный']
   ]},
  {id:'planet6',g:6,e:'🌍',ru:'Экология и защита планеты',
   tpl:[['We must ___ paper and plastic.','Мы должны … бумагу и пластик.'],['Air ___ is a serious problem.','… воздуха — серьёзная проблема.']],
   w:[
    ['environment','🌿','окружающая среда'],['pollution','🏭','загрязнение'],['recycle','♻️','перерабатывать'],
    ['renewable','🌬️','возобновляемый'],['rainforest','🌴','тропический лес'],['climate','🌦️','климат'],
    ['species','🐾','биологический вид'],['protect','🛡️','защищать'],['solar','☀️','солнечный'],['volunteer','🤝','волонтёр']
   ]}
);

/* ==================== 6 КЛАСС: ГРАММАТИКА (8 тем · Spotlight 6 + A2+/B1) ==================== */
if (typeof EN_GRAM !== 'undefined') EN_GRAM.push(
  {id:'g6-pp-ps',g:6,e:'⚖️',ru:'Present Perfect vs Past Simple',
   hint:'Есть ли точное время в прошлом (yesterday, last year, in 2023, ago)? Если да — Past Simple, если важен опыт/результат — Present Perfect!',
   rule:['<b>Past Simple</b> используем с точным временем в прошлом: <i>yesterday, last week, two days ago, in 2022</i> (I <b>visited</b> Rome in 2022).','<b>Present Perfect</b> (have/has + V3) — когда время НЕ названо, важен опыт или результат сейчас: <i>ever, never, already, yet, just</i> (I <b>have been</b> to Rome).'],
   ex:[['I have already finished my essay.','Я уже закончила сочинение (результат сейчас).'],['I finished my essay yesterday evening.','Я закончила сочинение вчера вечером (точное время).']],
   q:[
    ['She ___ to Paris last summer.','went','has gone','has been','Она ездила в Париж прошлым летом.'],
    ['___ you ever tried Japanese food?','Have','Did','Were','Ты когда-нибудь пробовала японскую еду?'],
    ['We ___ that documentary two days ago.','watched','have watched','watch','Мы смотрели тот документальный фильм два дня назад.'],
    ['I ___ my homework yet.','haven\'t done','didn\'t do','don\'t do','Я ещё не сделала домашнюю работу.'],
    ['When ___ he win his first medal?','did','has','was','Когда он выиграл свою первую медаль?'],
    ['Look! Someone ___ the window!','has broken','broke','breaks','Смотри! Кто-то разбил окно (и вот осколки)!']
   ],
   ord:[
    ['She went to Rome last year','Она ездила в Рим в прошлом году'],
    ['Have you ever seen a volcano','Ты когда-нибудь видела вулкан?'],
    ['I have just finished the project','Я только что закончила проект']
   ]},

  {id:'g6-pc-ps',g:6,e:'🎬',ru:'Past Continuous + Past Simple (when / while)',
   hint:'Длинное фоновое действие — was/were + -ing (обычно после while). Короткое действие, которое его прервало — Past Simple (обычно после when).',
   rule:['<b>while</b> + длинное действие (Past Continuous): <i>While I <b>was reading</b>...</i>','<b>when</b> + короткое прерывающее действие (Past Simple): <i>...<b>when</b> the phone <b>rang</b>.</i>'],
   ex:[['I was walking home when it started to rain.','Я шла домой, когда начался дождь.'],['While we were watching the film, the lights went out.','Пока мы смотрели фильм, погас свет.']],
   q:[
    ['I was doing my homework when my friend ___.','called','was calling','calls','Я делала уроки, когда позвонил мой друг.'],
    ['___ we were walking in the park, we saw a squirrel.','While','What','During','Пока мы гуляли в парке, мы увидели белку.'],
    ['They ___ football when the rain started.','were playing','played','are playing','Они играли в футбол, когда начался дождь.'],
    ['She dropped her phone while she ___ for the bus.','was running','ran','runs','Она уронила телефон, пока бежала на автобус.'],
    ['What were you doing ___ the teacher came in?','when','while','for','Что ты делала, когда вошёл учитель?'],
    ['He ___ dinner when the doorbell rang.','was cooking','cooked','cooks','Он готовил ужин, когда позвонили в дверь.']
   ],
   ord:[
    ['I was reading when he called','Я читала, когда он позвонил'],
    ['While they were walking it rained','Пока они гуляли, пошёл дождь'],
    ['She was sleeping when we arrived','Она спала, когда мы приехали']
   ]},

  {id:'g6-passive',g:6,e:'🏗️',ru:'Пассивный залог (Passive Voice: is / was + V3)',
   hint:'Предмет сам делает действие или действие делают НАД ним? Для пассива берём am/is/are (настоящее) или was/were (прошлое) + 3-ю форму глагола!',
   rule:['Пассивный залог: <b>be (is/are/was/were) + V3</b>, когда важно ЧТО сделано, а не КТО сделал.','Настоящее: <i>English <b>is spoken</b> worldwide.</i> Прошлое: <i>The telephone <b>was invented</b> in 1876.</i> Кем? — предлог <b>by</b>.'],
   ex:[['This museum is visited by thousands of tourists.','Этот музей посещают тысячи туристов.'],['The pyramids were built in ancient Egypt.','Пирамиды были построены в Древнем Египте.']],
   q:[
    ['Paper ___ recycled in our school.','is','are','was doing','Бумага перерабатывается в нашей школе.'],
    ['The Eiffel Tower ___ built in 1889.','was','is','were','Эйфелева башня была построена в 1889 году.'],
    ['These comic books ___ written by a famous artist.','were','was','is','Эти комиксы были написаны известным художником.'],
    ['Millions of emails ___ sent every minute.','are','is','was','Миллионы писем отправляются каждую минуту.'],
    ['This song was ___ in London.','recorded','record','recording','Эта песня была записана в Лондоне.'],
    ['The picture was painted ___ Leonardo da Vinci.','by','with','from','Картина была написана Леонардо да Винчи.']
   ],
   ord:[
    ['English is spoken all over world','На английском говорят по всему миру'],
    ['The castle was built centuries ago','Замок был построен столетия назад'],
    ['These lanterns are made of paper','Эти фонарики сделаны из бумаги']
   ]},

  {id:'g6-cond1',g:6,e:'🔀',ru:'Первое условное: If + Present, will',
   hint:'Внимательно! После слова if в английском НЕ ставят will — там всегда Present Simple, а will живёт во второй части!',
   rule:['Реальное условие на будущее: <b>If + Present Simple, will / won\'t + глагол</b>.','Запомни ловушку: <i>If it <b>rains</b></i> (НЕ will rain!), <i>we <b>will stay</b> at home.</i>'],
   ex:[['If we recycle more, our planet will be cleaner.','Если мы будем больше перерабатывать, планета станет чище.'],['You won\'t be late if you leave now.','Ты не опоздаешь, если выйдешь сейчас.']],
   q:[
    ['If it ___ tomorrow, we will stay indoors.','rains','will rain','rained','Если завтра пойдёт дождь, мы останемся дома.'],
    ['If you study hard, you ___ pass the test easily.','will','do','are','Если ты будешь усердно учиться, ты легко сдашь тест.'],
    ['We will miss the train if we ___ hurry!','don\'t','won\'t','didn\'t','Мы опоздаем на поезд, если не поторопимся!'],
    ['If she ___ enough time, she will join our club.','has','will have','had','Если у неё будет достаточно времени, она вступит в наш клуб.'],
    ['What ___ you do if you win the tournament?','will','do','did','Что ты будешь делать, если выиграешь турнир?'],
    ['If we protect forests, rare animals ___ survive.','will','are','were','Если мы будем защищать леса, редкие животные выживут.']
   ],
   ord:[
    ['If it rains we will stay','Если пойдёт дождь, мы останемся'],
    ['You will win if you practice','Ты победишь, если будешь тренироваться'],
    ['If she calls I will answer','Если она позвонит, я отвечу']
   ]},

  {id:'g6-modals',g:6,e:'🧭',ru:'Модальные: have to, don\'t have to, might',
   hint:'Нужно обязательно (have to), не обязательно (don\'t have to) или «возможно, случится» (might)?',
   rule:['<b>have to / has to</b> — обязанность по обстоятельствам («приходится / нужно»).','<b>don\'t have to</b> — НЕ запрет, а «не обязательно!» (в отличие от mustn\'t). <b>might</b> — возможность («может быть»).'],
   ex:[['You don\'t have to bring food — lunch is free.','Тебе не обязательно приносить еду — обед бесплатный.'],['Take a jacket, it might get chilly.','Возьми куртку, может похолодать.']],
   q:[
    ['Tomorrow is Sunday, so I ___ get up early!','don\'t have to','mustn\'t','has to','Завтра воскресенье, поэтому мне не нужно вставать рано!'],
    ['She ___ wear a helmet when she rides her bike.','has to','have to','might','Ей нужно надевать шлем, когда она катается на велосипеде.'],
    ['Look at the grey sky — it ___ snow tonight.','might','has to','mustn\'t','Посмотри на серое небо — вечером может пойти снег.'],
    ['Do we ___ buy tickets online?','have to','must','has to','Нам нужно покупать билеты онлайн?'],
    ['You ___ touch the museum exhibits! It\'s forbidden.','mustn\'t','don\'t have to','might','Нельзя трогать музейные экспонаты! Это запрещено.'],
    ['He isn\'t at school today. He ___ have a cold.','might','has to','doesn\'t have to','Его сегодня нет в школе. Возможно, он простудился.']
   ],
   ord:[
    ['I don\'t have to go today','Мне не нужно идти сегодня'],
    ['She has to finish her essay','Ей нужно закончить сочинение'],
    ['It might rain later this evening','Позже вечером может пойти дождь']
   ]},

  {id:'g6-rel',g:6,e:'🔗',ru:'Относительные местоимения: who, which, where, whose',
   hint:'О ком или о чём речь? Человек → who, предмет/животное → which, место → where, чей → whose.',
   rule:['<b>who</b> — для людей (<i>a friend <b>who</b> loves chess</i>). <b>which</b> — для предметов и животных (<i>a book <b>which</b> I read</i>).','<b>where</b> — для мест (<i>the park <b>where</b> we met</i>). <b>whose</b> — принадлежность («чей»: <i>the girl <b>whose</b> cat won</i>).'],
   ex:[['That is the museum where we saw ancient coins.','Вот музей, где мы видели древние монеты.'],['I met a scientist who studies stars.','Я познакомилась с учёным, который изучает звёзды.']],
   q:[
    ['A referee is a person ___ checks the rules of a game.','who','which','where','Судья — это человек, который следит за правилами игры.'],
    ['This is the cinema ___ we watched the new comedy.','where','who','which','Это кинотеатр, где мы смотрели новую комедию.'],
    ['I bought a camera ___ takes amazing photos.','which','who','where','Я купила камеру, которая делает потрясающие фото.'],
    ['Do you know the boy ___ sister plays the violin?','whose','who','which','Ты знаешь мальчика, чья сестра играет на скрипке?'],
    ['London is a city ___ millions of tourists visit.','which','who','whose','Лондон — это город, который посещают миллионы туристов.'],
    ['She is the coach ___ trained our champion team.','who','which','where','Она — тренер, которая подготовила нашу команду-чемпиона.']
   ],
   ord:[
    ['This is the park where we play','Это парк, где мы играем'],
    ['I have a friend who speaks Chinese','У меня есть друг, говорящий по-китайски'],
    ['That is the book which I love','Вот книга, которую я люблю']
   ]},

  {id:'g6-gerund',g:6,e:'🎯',ru:'Глагол + -ing или to? (enjoy / want)',
   hint:'После глаголов чувств и хобби (enjoy, love, hate, mind, finish) идёт -ing. После планов и желаний (want, decide, hope, promise) — to + глагол!',
   rule:['<b>+ глагол-ing</b>: enjoy, love, hate, finish, don\'t mind, be good at (<i>I enjoy <b>drawing</b></i>).','<b>+ to + глагол</b>: want, decide, hope, plan, promise, would like (<i>She decided <b>to learn</b> Chinese</i>).'],
   ex:[['I really enjoy taking photos of nature.','Мне очень нравится фотографировать природу.'],['We decided to join the eco-club.','Мы решили вступить в эко-клуб.']],
   q:[
    ['She enjoys ___ board games with her family.','playing','to play','play','Ей нравится играть в настольные игры с семьёй.'],
    ['We decided ___ a documentary about space.','to watch','watching','watch','Мы решили посмотреть документальный фильм о космосе.'],
    ['I don\'t mind ___ you with your English project.','helping','to help','help','Я не против помочь тебе с проектом по английскому.'],
    ['He hopes ___ a famous architect one day.','to become','becoming','become','Он надеется однажды стать известным архитектором.'],
    ['Have you finished ___ that mystery book?','reading','to read','read','Ты уже дочитала ту детективную книгу?'],
    ['Would you like ___ to the festival with us?','to come','coming','come','Хочешь пойти на фестиваль с нами?']
   ],
   ord:[
    ['I enjoy listening to good music','Мне нравится слушать хорошую музыку'],
    ['She wants to visit Japan soon','Она хочет скоро посетить Японию'],
    ['We finished doing our science project','Мы закончили делать наш научный проект']
   ]},

  {id:'g6-indef',g:6,e:'🔍',ru:'Somebody, anything, nowhere, everyone',
   hint:'Утверждение → some-, вопрос или отрицание → any-, отрицание с положительным глаголом → no-, «все/всё/везде» → every-.',
   rule:['<b>some-</b> (утверждения): somebody, something, somewhere. <b>any-</b> (вопросы и not): anybody, anything, anywhere.','<b>no-</b> (уже содержит «не»! Второй раз not НЕ ставим): <i><b>Nobody</b> knew the answer.</i> <b>every-</b>: everyone, everything, everywhere.'],
   ex:[['Did you see anything interesting at the exhibition?','Ты видела что-нибудь интересное на выставке?'],['There is nowhere better than home.','Нет места лучше дома.']],
   q:[
    ['Is there ___ interesting on TV tonight?','anything','something','nothing','Сегодня вечером есть что-нибудь интересное по ТВ?'],
    ['___ in our class loves the new gym!','Everyone','Anyone','Nowhere','Все в нашем классе обожают новый спортзал!'],
    ['I looked ___, but I couldn\'t find my keys.','everywhere','nowhere','anything','Я искала везде, но не смогла найти ключи.'],
    ['There is ___ at the door — go and check!','somebody','anybody','nobody','Кто-то у двери — иди проверь!'],
    ['She said ___ and smiled mysteriously.','nothing','anything','not nothing','Она ничего не сказала и загадочно улыбнулась.'],
    ['We didn\'t go ___ last weekend because of the storm.','anywhere','nowhere','somewhere','Мы никуда не ходили в прошлые выходные из-за шторма.']
   ],
   ord:[
    ['Everyone enjoyed the school parade','Всем понравился школьный парад'],
    ['Did you buy anything at market','Ты купила что-нибудь на рынке?'],
    ['Somebody left a blue umbrella here','Кто-то оставил здесь синий зонт']
   ]}
);

/* ==================== 6 КЛАСС: ФОНЕТИКА И ПРОИЗНОШЕНИЕ ==================== */
if (typeof EN_PHONICS !== 'undefined') EN_PHONICS.push(
  {id:'ph6-ed',g:6,e:'🥁',ru:'Окончание -ed: три звука [t], [d], [ɪd]',
   rule:'Окончание <b>-ed</b> читается по-разному! После глухих (p, k, s, sh, ch, f) — <b>[t]</b> (watched). После звонких и гласных — <b>[d]</b> (played). После <b>t / d</b> — отдельный слог <b>[ɪd]</b> (wanted, decided).',
   pairs:[
    ['watched','[wɒtʃt]','смотрел ([t])','🎬','t'],['worked','[wɜːkt]','работал ([t])','💻','t'],
    ['played','[pleɪd]','играл ([d])','⚽','d'],['cleaned','[kliːnd]','убирал ([d])','🧹','d'],
    ['wanted','[ˈwɒntɪd]','хотел ([ɪd])','⭐','id'],['decided','[dɪˈsaɪdɪd]','решил ([ɪd])','🎯','id']
   ],
   q:[
    {ask:'Как звучит окончание -ed в слове wanted?',hear:'wanted',a:'[ɪd] (отдельный слог)',o:['[ɪd] (отдельный слог)','[t]','[d]']},
    {ask:'Как звучит окончание -ed в слове watched?',hear:'watched',a:'[t]',o:['[t]','[ɪd]','[d]']},
    {ask:'Как звучит окончание -ed в слове played?',hear:'played',a:'[d]',o:['[d]','[ɪd]','[t]']},
    {ask:'В каком слове -ed добавляет новый слог [ɪd]?',hear:'decided',a:'decided',o:['decided','worked','cleaned']},
    {ask:'Послушай и выбери слово со звуком [t] на конце',hear:'worked',a:'worked',o:['worked','wanted','played']},
    {ask:'Послушай и выбери слово со звуком [d] на конце',hear:'cleaned',a:'cleaned',o:['cleaned','watched','decided']}
   ]},
  {id:'ph6-ough',g:6,e:'🧩',ru:'Загадочное ough и хитрые слова (6 класс)',
   rule:'Сочетание <b>ough</b> — главный хамелеон английского: <b>though</b> [ðəʊ] (хотя), <b>through</b> [θruː] (сквозь), <b>thought</b> [θɔːt] (думал), <b>enough</b> [ɪˈnʌf] (достаточно). Запоминаем их звучание целиком!',
   pairs:[
    ['though','[ðəʊ]','хотя','🤔','əʊ'],['through','[θruː]','сквозь, через','🚇','uː'],
    ['thought','[θɔːt]','мысль / думал','💭','ɔː'],['enough','[ɪˈnʌf]','достаточно','👌','ʌf'],
    ['brought','[brɔːt]','принёс','🎁','ɔː'],['cough','[kɒf]','кашель','🧣','ɒf']
   ],
   q:[
    {ask:'Послушай и выбери слово «сквозь / через»',hear:'through',a:'through',o:['through','though','thought']},
    {ask:'Послушай и выбери слово «достаточно»',hear:'enough',a:'enough',o:['enough','cough','though']},
    {ask:'Послушай и выбери слово «думал / мысль»',hear:'thought',a:'thought',o:['thought','through','though']},
    {ask:'В каком слове gh читается как звук [f]?',hear:'enough',a:'enough',o:['enough','through','though']},
    {ask:'Послушай и выбери слово «хотя»',hear:'though',a:'though',o:['though','thought','brought']},
    {ask:'Послушай и выбери слово «принёс»',hear:'brought',a:'brought',o:['brought','through','cough']}
   ]}
);

/* ==================== 6 КЛАСС: ИНТЕРАКТИВНЫЕ ИСТОРИИ (A2+ / B1) ==================== */
if (typeof EN_STORIES !== 'undefined') EN_STORIES.push(
  {id:'st6-film',g:6,e:'🎬',title:'The School Film Festival',ru:'Школьный кинофестиваль',level:'A2+ / B1',
   lines:[
    ['👧 Polina','Have you ever made a short film, Kirill? Our class is entering the school festival!','Кирилл, ты когда-нибудь снимал короткометражку? Наш класс участвует в школьном фестивале!'],
    ['👦 Kirill','Awesome! Last year my brother made a comedy, and the whole audience laughed nonstop.','Круто! В прошлом году мой брат снял комедию, и весь зал смеялся без остановки.'],
    ['👧 Polina','We decided to shoot a documentary about local wildlife, with English subtitles!','Мы решили снять документальный фильм о местной природе с английскими субтитрами!'],
    ['👦 Kirill','Sounds creative! While I was walking in the park yesterday, I filmed a family of ducks.','Звучит креативно! Пока я вчера гулял в парке, я снял семью уток.'],
    ['👧 Polina','That clip would be perfect! If we finish editing by Friday, our teacher will review it.','Этот ролик идеально подойдёт! Если мы закончим монтаж к пятнице, учитель посмотрит его.'],
    ['👦 Kirill','Count me in — I really enjoy working with photography and cameras!','Я в деле — мне очень нравится работать с фотографией и камерами!']
   ],
   qs:[
    {ask:'What kind of film did Polina\'s class decide to make?',ru:'Какой фильм решил снять класс Полины?',a:'a documentary about wildlife',o:['a documentary about wildlife','a scary thriller','a space comedy']},
    {ask:'What was Kirill doing when he filmed the ducks?',ru:'Что делал Кирилл, когда снял уток?',a:'walking in the park',o:['walking in the park','sitting in the cinema','riding the underground']},
    {ask:'What will happen if they finish editing by Friday?',ru:'Что случится, если они закончат монтаж к пятнице?',a:'their teacher will review it',o:['their teacher will review it','the festival will close','they will win a medal immediately']}
   ]},
  {id:'st6-eco',g:6,e:'🌿',title:'Green School Challenge',ru:'Эко-челлендж в школе',level:'A2+ / B1',
   lines:[
    ['👧 Dasha','Look at this poster! Our school has started a Green Challenge to protect the environment.','Смотри на этот плакат! Наша школа запустила «Зелёный челлендж» для защиты окружающей среды.'],
    ['👦 Mark','Cool! What do we have to do?','Классно! Что нам нужно делать?'],
    ['👧 Dasha','First, paper and plastic are recycled in special bins on every floor.','Во-первых, бумага и пластик перерабатываются в специальных контейнерах на каждом этаже.'],
    ['👦 Mark','That\'s easy! And if students ride bikes or walk, air pollution will drop too.','Это просто! А если ученики будут ездить на велосипедах или ходить пешком, загрязнение воздуха тоже снизится.'],
    ['👧 Dasha','Exactly! On Saturday volunteers are planting trees near the stadium. You don\'t have to bring tools — everything is provided.','Точно! В субботу волонтёры сажают деревья возле стадиона. Инструменты приносить не обязательно — всё выдадут.'],
    ['👦 Mark','Great, I might invite my cousin too — she is really interested in climate and solar energy!','Отлично, я, может быть, позову и двоюродную сестру — она очень интересуется климатом и солнечной энергией!']
   ],
   qs:[
    {ask:'Where are paper and plastic recycled?',ru:'Где перерабатывают бумагу и пластик?',a:'in special bins on every floor',o:['in special bins on every floor','only at the stadium','nowhere in the school']},
    {ask:'Do volunteers have to bring their own tools?',ru:'Нужно ли волонтёрам приносить свои инструменты?',a:'No, they don\'t have to',o:['No, they don\'t have to','Yes, they must bring two spades','Only on Mondays']},
    {ask:'Why might Mark invite his cousin?',ru:'Почему Марк может позвать двоюродную сестру?',a:'she is interested in climate and solar energy',o:['she is interested in climate and solar energy','she wants to watch fireworks','she lost her helmet']}
   ]},
  {id:'st6-history',g:6,e:'🏛️',title:'Mystery of the Ancient Map',ru:'Тайна древней карты',level:'A2+ / B1',
   lines:[
    ['👧 Alice','Have you visited the new history exhibition at the city museum yet?','Ты уже был на новой исторической выставке в городском музее?'],
    ['👦 Leo','Yes, I went there with my class two days ago! It was unforgettable.','Да, я ходил туда с классом два дня назад! Это было незабываемо.'],
    ['👧 Alice','What was the most interesting exhibit?','Какой экспонат был самым интересным?'],
    ['👦 Leo','An ancient map which was discovered inside old stone ruins in the 19th century!','Древняя карта, которую обнаружили внутри старых каменных руин в XIX веке!'],
    ['👧 Alice','Whoa! Was it drawn by a famous explorer?','Ого! Её нарисовал какой-то знаменитый исследователь?'],
    ['👦 Leo','Nobody knows for sure! Some historians think it shows the route to a sunken treasure.','Никто не знает наверняка! Некоторые историки считают, что она показывает путь к затонувшему сокровищу.']
   ],
   qs:[
    {ask:'When did Leo visit the museum?',ru:'Когда Лео ходил в музей?',a:'two days ago',o:['two days ago','next Friday','he hasn\'t been there yet']},
    {ask:'Where was the ancient map discovered?',ru:'Где была обнаружена древняя карта?',a:'inside old stone ruins',o:['inside old stone ruins','in a school library','on a train platform']},
    {ask:'Who knows for sure who drew the map?',ru:'Кто точно знает, кто нарисовал карту?',a:'Nobody',o:['Nobody','Leo\'s teacher','Everyone']}
   ]},
  {id:'st6-trip',g:6,e:'🚇',title:'Smart Travellers in the City',ru:'Умные путешественники в городе',level:'A2+ / B1',
   lines:[
    ['👩 Aunt Olga','Before we take the underground to the festival, let\'s check our route, girls!','Перед тем как поехать на метро на фестиваль, давайте проверим маршрут, девочки!'],
    ['👧 Sofia','We have to change trains at Central Station, which is two stops away.','Нам нужно сделать пересадку на Центральной станции — это через две остановки.'],
    ['👩 Aunt Olga','Right! Look at the sign: Platform 3 is for the green line.','Верно! Смотри на указатель: платформа 3 — это зелёная ветка.'],
    ['👧 Sofia','It\'s so busy today! If we don\'t stay close together, we might lose each other in the crowd.','Сегодня так людно! Если мы не будем держаться рядом, мы можем потерять друг друга в толпе.'],
    ['👩 Aunt Olga','Good thinking! And remember: when we exit, pedestrians must cross only at the zebra crossing.','Умница! И помни: когда выйдем, пешеходы должны переходить дорогу только по «зебре».'],
    ['👧 Sofia','Got it! Look, the parade lanterns are already shining down the avenue!','Поняла! Смотри, праздничные фонарики уже светятся вдоль проспекта!']
   ],
   qs:[
    {ask:'Where do they have to change trains?',ru:'Где им нужно сделать пересадку?',a:'at Central Station',o:['at Central Station','at the roundabout','at the stadium']},
    {ask:'Why must they stay close together?',ru:'Почему им нужно держаться рядом?',a:'they might lose each other in the crowd',o:['they might lose each other in the crowd','the platform is closed','they forgot their costumes']},
    {ask:'Where must pedestrians cross the road?',ru:'Где пешеходы должны переходить дорогу?',a:'at the zebra crossing',o:['at the zebra crossing','anywhere on the avenue','inside the underground']}
   ]}
);

