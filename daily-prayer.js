// Short passages from the Russian Synodal translation. Stored locally for offline reading.
const prayerDaysPlan=[
 [
  ['Приготовление сердца','Отложите дела и попросите Бога обновить ваше сердце.','Псалом 50:12','Сердце чистое сотвори во мне, Боже, и дух правый обнови внутри меня.'],
  ['Прославление Бога','Вспомните, за что вы хотите прославить Бога сегодня.','Псалом 102:1','Благослови, душа моя, Господа, и вся внутренность моя — святое имя Его.'],
  ['Исповедание','Назовите перед Богом то, что беспокоит совесть.','1 Иоанна 1:9','Если исповедуем грехи наши, то Он, будучи верен и праведен, простит нам грехи наши и очистит нас от всякой неправды.'],
  ['Духовный рост','Попросите мудрости для решения, которое предстоит принять.','Иакова 1:5','Если же у кого из вас недостает мудрости, да просит у Бога, дающего всем просто и без упреков, — и дастся ему.'],
  ['Ходатайство','Помолитесь по имени о близком человеке.','1 Тимофею 2:1','Итак прежде всего прошу совершать молитвы, прошения, моления, благодарения за всех человеков.'],
  ['Личные просьбы','Откройте Богу свои нужды без спешки.','Филиппийцам 4:6','Не заботьтесь ни о чем, но всегда в молитве и прошении с благодарением открывайте свои желания пред Богом.'],
  ['Благодарение','Вспомните одну конкретную радость и поблагодарите за неё.','1 Фессалоникийцам 5:18','За все благодарите: ибо такова о вас воля Божия во Христе Иисусе.']
 ],[
  ['Остановка','Побудьте немного в тишине, прежде чем начать говорить.','Псалом 45:11','Остановитесь и познайте, что Я — Бог: буду превознесен в народах, превознесен на земле.'],
  ['Хвала','Поблагодарите Бога за то, Кто Он, не только за Его дары.','Псалом 149:1','Пойте Господу песнь новую; хвала Ему в собрании святых.'],
  ['Прощение','Попросите Божьей помощи простить того, кого трудно простить.','Матфея 6:12','И прости нам долги наши, как и мы прощаем должникам нашим.'],
  ['Доверие','Назовите то, в чём сегодня хотите довериться Богу.','Притчи 3:5','Надейся на Господа всем сердцем твоим, и не полагайся на разум твой.'],
  ['Молитва за ближних','Вспомните того, кто сейчас несёт тяжёлую ношу.','Галатам 6:2','Носите бремена друг друга, и таким образом исполните закон Христов.'],
  ['Заботы дня','Передайте Богу одну тревогу, которую носите в себе.','1 Петра 5:7','Все заботы ваши возложите на Него, ибо Он печется о вас.'],
  ['Благодарение','Вспомните тихое добро, которое легко было не заметить.','Псалом 117:1','Славьте Господа, ибо Он благ, ибо вовек милость Его.']
 ],[
  ['Встреча с Богом','Начните с простой молитвы о внимании к Божьему Слову.','Псалом 118:18','Открой очи мои, и увижу чудеса закона Твоего.'],
  ['Хвала Творцу','Посмотрите вокруг и назовите то, что восхищает вас в Божьем творении.','Псалом 18:2','Небеса проповедуют славу Божию, и о делах рук Его вещает твердь.'],
  ['Честная молитва','Попросите Бога показать, что в вашей жизни нуждается в переменах.','Псалом 138:23','Испытай меня, Боже, и узнай сердце мое; испытай меня и узнай помышления мои.'],
  ['Молитва о мире','Вспомните ситуацию, в которой хотите принять Христов мир.','Иоанна 14:27','Мир оставляю вам, мир Мой даю вам; не так, как мир дает, Я даю вам. Да не смущается сердце ваше и да не устрашается.'],
  ['Молитва за церковь','Помолитесь о единстве и ободрении вашей общины.','1 Фессалоникийцам 5:11','Посему увещевайте друг друга и назидайте один другого, как вы и делаете.'],
  ['Нужды дня','Расскажите Богу о том, в чём вам нужна помощь именно сегодня.','Матфея 6:11','Хлеб наш насущный дай нам на сей день.'],
  ['Благодарение','Поблагодарите Бога за человека, который поддержал вас.','Филиппийцам 1:3','Благодарю Бога моего при всяком воспоминании о вас.']
 ]
];
// Editorial renderings of the bundled excerpts, not a separately licensed Bible edition.
const dailyVerseLanguages={en:[
 ['Create a clean heart in me, O God, and renew a steadfast spirit within me.','Bless the Lord, my soul; let all that is within me bless his holy name.','If we confess our sins, he is faithful and just to forgive us and cleanse us from all unrighteousness.','If any of you lacks wisdom, ask God, who gives generously to all without reproach, and it will be given.','First of all, I urge that petitions, prayers, intercessions and thanksgivings be made for everyone.','Do not be anxious about anything. In everything, by prayer and petition with thanksgiving, make your requests known to God.','Give thanks in all circumstances, for this is God’s will for you in Christ Jesus.'],
 ['Be still and know that I am God; I will be exalted among the nations and on the earth.','Sing a new song to the Lord; praise him in the assembly of the faithful.','Forgive us our debts, as we also forgive our debtors.','Trust in the Lord with all your heart and do not lean on your own understanding.','Carry one another’s burdens, and so fulfill the law of Christ.','Cast all your worries on him, because he cares for you.','Give thanks to the Lord, for he is good; his mercy endures forever.'],
 ['Open my eyes, that I may see wonders in your law.','The heavens declare the glory of God, and the sky proclaims the work of his hands.','Search me, O God, and know my heart; test me and know my thoughts.','Peace I leave with you; my peace I give you. I do not give as the world gives. Do not let your hearts be troubled or afraid.','Encourage one another and build each other up, as you are already doing.','Give us today our daily bread.','I thank my God every time I remember you.']
],az:[
 ['Ey Allah, məndə təmiz ürək yarat, içimdə sabit ruhu yenilə.','Ey canım, Rəbbə alqış et! Bütün varlığım Onun müqəddəs adını alqışlasın.','Günahlarımızı etiraf etsək, O, sadiq və ədalətli olduğu üçün bizi bağışlayar və hər haqsızlıqdan təmizləyər.','Sizdən kiminsə hikməti çatmırsa, hər kəsə səxavətlə və qınamadan verən Allahdan istəsin; ona veriləcək.','Hər şeydən əvvəl bütün insanlar üçün yalvarışlar, dualar, vəsatətlər və şükürlər edilməsini istəyirəm.','Heç nəyə görə narahat olmayın. Hər vəziyyətdə dua və yalvarışla, şükür edərək istəklərinizi Allaha bildirin.','Hər vəziyyətdə şükür edin, çünki Məsih İsada Allahın sizin üçün iradəsi budur.'],
 ['Sakit olun və bilin ki, Mən Allaham. Xalqlar arasında və yer üzündə ucalacağam.','Rəbbə yeni nəğmə oxuyun, sadiqlərin toplantısında Ona həmd edin.','Bizə borclu olanları bağışladığımız kimi, bizim borclarımızı da bağışla.','Bütün ürəyinlə Rəbbə güvən, öz anlayışına arxalanma.','Bir-birinizin yüklərini daşıyın və beləcə Məsihin qanununu yerinə yetirin.','Bütün qayğılarınızı Ona həvalə edin, çünki O sizin qayğınıza qalır.','Rəbbə şükür edin, çünki O yaxşıdır, mərhəməti əbədidir.'],
 ['Gözlərimi aç ki, qanunundakı möcüzələri görüm.','Göylər Allahın əzəmətini bəyan edir, səma Onun əllərinin işini bildirir.','Ey Allah, məni yoxla və ürəyimi tanı. Məni sına və düşüncələrimi bil.','Sizə sülh qoyub gedirəm, Öz sülhümü sizə verirəm. Mən dünyanın verdiyi kimi vermirəm. Qəlbiniz narahat olmasın və qorxmasın.','Etdiyiniz kimi, bir-birinizi ruhlandırın və möhkəmləndirin.','Gündəlik çörəyimizi bu gün bizə ver.','Hər dəfə sizi xatırlayanda Allahıma şükür edirəm.']
]};
function localizedBible(verse){const lang=uiLanguage(),plan=prayerDaysPlan.findIndex(p=>p.some(row=>row[3]===verse)),step=prayerDaysPlan[plan]?.findIndex(row=>row[3]===verse);return dailyVerseLanguages[lang]?.[plan]?.[step]||verse}

// Each additional plan has a dedicated intercession theme and a different blend of readings.
const intercessionThemes=`
Семьи|Families|Ailələr
Дети|Children|Uşaqlar
Подростки|Teenagers|Yeniyetmələr
Пожилые люди|Older people|Yaşlı insanlar
Люди в одиночестве|People who are lonely|Tənha insanlar
Люди в болезни|People who are ill|Xəstə insanlar
Те, кто ухаживает за больными|People caring for the sick|Xəstələrə qulluq edənlər
Люди в утрате|People who are grieving|Yas içində olanlar
Соседи|Neighbors|Qonşular
Коллеги|Coworkers|İş yoldaşları
Учителя|Teachers|Müəllimlər
Студенты|Students|Tələbələr
Люди в поиске работы|People looking for work|İş axtaranlar
Семьи в нужде|Families in need|Ehtiyac içində olan ailələr
Медицинские работники|Healthcare workers|Tibb işçiləri
Миссионеры|Missionaries|Missionerlər
Пасторы|Pastors|Pastorlar
Церковные волонтёры|Church volunteers|İcma könüllüləri
Новые верующие|New believers|Yeni iman edənlər
Люди, потерявшие надежду|People who have lost hope|Ümidini itirənlər
Беженцы|Refugees|Qaçqınlar
Люди в плену зависимости|People struggling with addiction|Asılılıqla mübarizə aparanlar
Люди, с которыми трудно общаться|People we find hard to talk to|Ünsiyyət qurmaqda çətinlik çəkdiyimiz insanlar
Те, с кем нужно примириться|People we need to reconcile with|Barışmalı olduğumuz insanlar
Приёмные семьи|Foster families|Himayədar ailələr
Люди, работающие вдали от дома|People working far from home|Evdən uzaqda işləyənlər
Жители мест, где идёт война|People living through war|Müharibə bölgələrində yaşayanlar
Те, кто принимает решения для общества|People making decisions for their communities|Cəmiyyət üçün qərar verənlər
`.trim();
addLabels(intercessionThemes);
addLabels('Назовите Богу конкретного человека или семью и помолитесь об их нуждах.|Think of a specific person or family and bring their needs to God.|Konkret bir insanı və ya ailəni düşünün və onların ehtiyacları üçün Allaha dua edin.');
const dailyPlans=[...prayerDaysPlan,...intercessionThemes.split('\n').map((line,i)=>{
 const plan=Array.from({length:7},(_,step)=>prayerDaysPlan[(Math.floor((i+1)/3**(step%3))+step)%3][step]);
 plan[4]=[line.split('|')[0],'Назовите Богу конкретного человека или семью и помолитесь об их нуждах.',...plan[4].slice(2)];
 return plan;
})];
function shuffledPrayerCycle(cycle){
 let seed=(cycle^0x9e3779b9)>>>0;
 const order=dailyPlans.map((_,i)=>i);
 for(let i=order.length-1;i>0;i--){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const j=Math.floor(seed/4294967296*(i+1));
  [order[i],order[j]]=[order[j],order[i]];
 }
 return order;
}
function dailyPlan(date=new Date()){
 const day=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);
 const n=dailyPlans.length,cycle=Math.floor(day/n),slot=day-cycle*n;
 const order=shuffledPrayerCycle(cycle);
 if(slot<2&&order[0]===shuffledPrayerCycle(cycle-1)[n-1]) [order[0],order[1]]=[order[1],order[0]];
 return dailyPlans[order[slot]];
}
