// Exercise catalogue. Poses are keyframes for FIG (see fig.js). Floor y = 185.
// type: 'reps' | 'time'; base = reps or seconds at level "intermediate"; tempo = seconds per animation cycle (= 1 rep)
// impact: 1 = jumping/high impact; side: reps counted per side; met = metabolic equivalent for kcal estimate.
const STAND = { x: 100, y: 120 };
const PUSH_UP = { x: 95.3, y: 152.8, t: 112.75, th1: -67.25, sh1: -67.25, th2: -67.25, sh2: -66, f1: 20, f2: 20, w1: [138, 181], wb: 'up' };
const PUSH_DN = { x: 99.3, y: 166.9, t: 98.7, th1: -81.3, sh1: -81.3, th2: -81.3, sh2: -80, f1: 10, f2: 10, w1: [138, 181], wb: [-1, -1.2] };
const LIE_KNEES = { x: 96, y: 178, t: -90, hd: -90, a1: [128, 180], ab: 'up', f1: 90, f2: 90 };

const EXERCISES = {
  march: {
    type: 'time', base: 40, tempo: 1.2, impact: 0, met: 3.5, view: 'side',
    poses: [
      { ...STAND, th1: 75, sh1: 0, th2: -3, sh2: -3, ua1: -30, la1: 15, ua2: 35, la2: 85 },
      { ...STAND, th1: -3, sh1: -3, th2: 75, sh2: 0, ua1: 35, la1: 85, ua2: -30, la2: 15 }],
    n: { tr: 'Yerinde Yürüyüş', ru: 'Ходьба на месте', ka: 'ადგილზე სიარული' },
    d: { tr: 'Dik dur, dizlerini sırayla kalça hizasına doğru kaldır, kollarını doğal şekilde salla.', ru: 'Стой прямо, поочерёдно поднимай колени к уровню бёдер, руки двигаются свободно.', ka: 'დადექი სწორად, მონაცვლეობით აწიე მუხლები წელის დონემდე, ხელები ბუნებრივად იმოძრავე.' },
    tip: { tr: 'Karnını hafifçe sık, sırtını kamburlaştırma.', ru: 'Слегка напряги живот, не сутулься.', ka: 'მუცელი ოდნავ დაძაბე, ზურგი არ მოხარო.' }
  },
  armcircle: {
    type: 'time', base: 30, tempo: 0.9, impact: 0, met: 2.8, view: 'front',
    poses: [
      { ...STAND, th1: 5, sh1: 5, th2: -5, sh2: -5, ua1: 72, la1: 72, ua2: -72, la2: -72 },
      { ...STAND, th1: 5, sh1: 5, th2: -5, sh2: -5, ua1: 108, la1: 108, ua2: -108, la2: -108 }],
    n: { tr: 'Kol Çevirme', ru: 'Круги руками', ka: 'ხელების ბრუნვა' },
    d: { tr: 'Kollarını yana aç ve omuz hizasında küçük daireler çiz. Yarı sürede yönü değiştir.', ru: 'Разведи руки в стороны и делай небольшие круги на уровне плеч. На середине смени направление.', ka: 'ხელები გვერდზე გაშალე და მხრის დონეზე პატარა წრეები აკეთე. შუა დროს მიმართულება შეცვალე.' },
    tip: { tr: 'Omuzlarını kulaklarından uzak tut.', ru: 'Не поднимай плечи к ушам.', ka: 'მხრები ყურებთან არ აწიო.' }
  },
  jack: {
    type: 'time', base: 30, tempo: 1.0, impact: 1, met: 8, view: 'front', weights: [1, 1, 1, 1],
    poses: [
      { ...STAND, th1: 4, sh1: 4, th2: -4, sh2: -4, ua1: 12, la1: 8, ua2: -12, la2: -8 },
      { x: 100, y: 108, th1: 13, sh1: 13, th2: -13, sh2: -13, ua1: 90, la1: 100, ua2: -90, la2: -100 },
      { x: 100, y: 124.4, th1: 22, sh1: 22, th2: -22, sh2: -22, ua1: 165, la1: 172, ua2: -165, la2: -172 },
      { x: 100, y: 108, th1: 13, sh1: 13, th2: -13, sh2: -13, ua1: 90, la1: 100, ua2: -90, la2: -100 }],
    n: { tr: 'Jumping Jack', ru: 'Прыжки «звёздочка»', ka: 'ჯამპინგ ჯეკი' },
    d: { tr: 'Zıplarken bacaklarını aç ve kollarını başının üstünde birleştir, tekrar zıplayıp başlangıca dön.', ru: 'В прыжке расставь ноги и подними руки над головой, следующим прыжком вернись в исходное положение.', ka: 'ხტომისას ფეხები გაშალე და ხელები თავს ზემოთ შეაერთე, მერე ხტომით საწყის მდგომარეობაში დაბრუნდი.' },
    tip: { tr: 'Parmak uçlarına yumuşak in, dizlerini kilitleme.', ru: 'Приземляйся мягко на носки, не блокируй колени.', ka: 'რბილად დაეშვი თითებზე, მუხლები არ გაჭიმო ბოლომდე.' }
  },
  highknee: {
    type: 'time', base: 25, tempo: 0.6, impact: 1, met: 8, view: 'side',
    poses: [
      { x: 100, y: 116, th1: 95, sh1: 5, th2: -4, sh2: -8, f2: 70, ua1: -40, la1: 40, ua2: 55, la2: 130 },
      { x: 100, y: 116, th1: -4, sh1: -8, f1: 70, th2: 95, sh2: 5, ua1: 55, la1: 130, ua2: -40, la2: 40 }],
    n: { tr: 'Yüksek Diz Koşusu', ru: 'Бег с высоким подъёмом колен', ka: 'მაღალი მუხლებით სირბილი' },
    d: { tr: 'Yerinde koşarken dizlerini kalça hizasına kadar kaldır, kollarını aktif kullan.', ru: 'Бег на месте, поднимая колени до уровня бёдер, активно работай руками.', ka: 'ადგილზე ირბინე, მუხლები წელის დონემდე აწიე და ხელებითაც აქტიურად იმუშავე.' },
    tip: { tr: 'Parmak uçlarında kal, gövdeni dik tut.', ru: 'Держись на носках, корпус прямо.', ka: 'თითებზე იდექი, ტანი სწორად გეჭიროს.' }
  },
  squat: {
    type: 'reps', base: 12, tempo: 2.2, impact: 0, met: 5, view: 'side',
    poses: [
      { ...STAND, a1: [100, 180], ua1: 8, la1: 8, ua2: 8, la2: 8 },
      { x: 82, y: 148, t: 140, a1: [100, 180], ua1: 92, la1: 92, ua2: 92, la2: 92 }],
    n: { tr: 'Squat (Çömelme)', ru: 'Приседания', ka: 'ჩაჯდომა (სქვოთი)' },
    d: { tr: 'Ayaklar omuz genişliğinde. Kalçanı sandalyeye oturur gibi geriye ve aşağı it, sonra topuklarından itip kalk.', ru: 'Ноги на ширине плеч. Отводи таз назад и вниз, как будто садишься на стул, затем встань, отталкиваясь пятками.', ka: 'ფეხები მხრების სიგანეზე. მენჯი უკან და ქვემოთ წაიღე, თითქოს სკამზე ჯდები, მერე ქუსლებით მოიწიე და ადექი.' },
    tip: { tr: 'Dizler ayak parmaklarıyla aynı yöne baksın, topuklar yerden kalkmasın.', ru: 'Колени смотрят туда же, куда носки; пятки не отрываются от пола.', ka: 'მუხლები ფეხის თითების მიმართულებით უნდა იყოს, ქუსლები იატაკს არ მოსწყვიტო.' }
  },
  jumpsquat: {
    type: 'reps', base: 10, tempo: 1.8, impact: 1, met: 8, view: 'side', weights: [1.2, 0.6, 0.6],
    poses: [
      { x: 82, y: 148, t: 140, a1: [100, 180], ua1: -30, la1: -20, ua2: -30, la2: -20 },
      { x: 100, y: 102, f1: 30, f2: 30, ua1: 160, la1: 165, ua2: 160, la2: 165 },
      { ...STAND, a1: [100, 180], ua1: 40, la1: 40, ua2: 40, la2: 40 }],
    n: { tr: 'Zıplamalı Squat', ru: 'Приседания с выпрыгиванием', ka: 'ჩაჯდომა ხტომით' },
    d: { tr: 'Squat pozisyonuna in, oradan güçlü şekilde yukarı zıpla ve yumuşakça tekrar squata in.', ru: 'Опустись в присед и мощно выпрыгни вверх, мягко приземлись снова в присед.', ka: 'ჩაჯექი, იქიდან ძლიერად ახტი ზემოთ და რბილად დაეშვი ისევ ჩაჯდომაში.' },
    tip: { tr: 'İnişte dizlerini bük, sesli değil sessiz in.', ru: 'Приземляйся на согнутые колени, тихо.', ka: 'დაშვებისას მუხლები მოხარე, ჩუმად დაეშვი.' }
  },
  lunge: {
    type: 'reps', base: 8, side: 1, tempo: 2.4, impact: 0, met: 5, view: 'side',
    poses: [
      { x: 92, y: 124, a1: [118, 180], a2: [66, 174], ab2: 'down', f2: 60, ua1: 5, la1: 5, ua2: 5, la2: 5 },
      { x: 90, y: 150, a1: [118, 180], a2: [66, 174], ab2: 'down', f2: 60, ua1: 5, la1: 5, ua2: 5, la2: 5 }],
    n: { tr: 'Lunge (Hamle)', ru: 'Выпады', ka: 'ლანჯი (წინ გადადგმა)' },
    d: { tr: 'Bir adım öne at, iki dizini de yaklaşık 90° bükerek alçal, arka diz yere yaklaşsın. Öndeki topuktan itip kalk.', ru: 'Сделай шаг вперёд и опустись, сгибая оба колена примерно на 90°, заднее колено почти касается пола. Поднимись, отталкиваясь передней пяткой.', ka: 'გადადგი ნაბიჯი წინ და დაეშვი, ორივე მუხლი დაახლოებით 90°-ზე მოხარე, უკანა მუხლი იატაკს მიუახლოვდეს. წინა ქუსლით მოიწიე და ადექი.' },
    tip: { tr: 'Gövde dik, öndeki diz ayak bileğinin üstünde.', ru: 'Корпус прямо, переднее колено над лодыжкой.', ka: 'ტანი სწორად, წინა მუხლი კოჭის თავზე.' }
  },
  pushup: {
    type: 'reps', base: 10, tempo: 2, impact: 0, met: 8, view: 'side',
    poses: [PUSH_UP, PUSH_DN],
    n: { tr: 'Şınav', ru: 'Отжимания', ka: 'აზიდვა (პუშაპი)' },
    d: { tr: 'Eller omuz altında, vücut baştan topuğa düz. Göğsün yere yaklaşana kadar alçal ve it.', ru: 'Руки под плечами, тело прямое от головы до пяток. Опустись, пока грудь почти не коснётся пола, и выжми себя вверх.', ka: 'ხელები მხრების ქვეშ, სხეული თავიდან ქუსლებამდე სწორი. დაეშვი, სანამ მკერდი იატაკს არ მიუახლოვდება, და ააწიე.' },
    tip: { tr: 'Kalçanı düşürme ve kaldırma; dirsekler 45° geriye.', ru: 'Не проваливай и не поднимай таз; локти под 45° назад.', ka: 'მენჯი არ ჩაწიო და არც ასწიო; იდაყვები 45°-ით უკან.' }
  },
  kneepush: {
    type: 'reps', base: 10, tempo: 2, impact: 0, met: 4, view: 'side',
    poses: [
      { x: 94.7, y: 161, t: 124.5, th1: -55.5, sh1: -120, th2: -55.5, sh2: -112, f1: -150, f2: -140, w1: [133, 181], wb: 'up' },
      { x: 98.9, y: 170.1, t: 105.25, th1: -74.75, sh1: -120, th2: -74.75, sh2: -112, f1: -150, f2: -140, w1: [133, 181], wb: [-1, -1.2] }],
    n: { tr: 'Dizüstü Şınav', ru: 'Отжимания с колен', ka: 'აზიდვა მუხლებიდან' },
    d: { tr: 'Dizlerin yerde, vücudun dizden başa düz bir çizgi. Göğsünü yere yaklaştır ve geri it.', ru: 'Колени на полу, тело — прямая линия от колен до головы. Опусти грудь к полу и выжми обратно.', ka: 'მუხლები იატაკზე, სხეული მუხლებიდან თავამდე სწორი ხაზია. მკერდი იატაკს მიუახლოვე და უკან ააწიე.' },
    tip: { tr: 'Dizinin altına yastık koyabilirsin.', ru: 'Можно подложить под колени подушку.', ka: 'მუხლების ქვეშ ბალიში შეგიძლია დაიდო.' }
  },
  plank: {
    type: 'time', base: 30, tempo: 3, impact: 0, met: 3.8, view: 'side',
    poses: [
      { x: 99, y: 165.3, t: 100.3, th1: -79.7, sh1: -79.7, th2: -79.7, sh2: -78.5, f1: 15, f2: 15, ua1: 0, la1: 90, ua2: 0, la2: 90 },
      { x: 99, y: 163.6, t: 100.3, th1: -77.9, sh1: -79.7, th2: -77.9, sh2: -78.5, f1: 15, f2: 15, ua1: 0, la1: 90, ua2: 0, la2: 90 }],
    n: { tr: 'Plank', ru: 'Планка', ka: 'პლანკა' },
    d: { tr: 'Dirsekler omuz altında, ön kollar yerde. Vücudunu düz bir tahta gibi tut ve bekle.', ru: 'Локти под плечами, предплечья на полу. Держи тело прямым, как доска.', ka: 'იდაყვები მხრების ქვეშ, წინამხრები იატაკზე. სხეული ფიცარივით სწორად გეჭიროს.' },
    tip: { tr: 'Karnını ve kalçanı sık, nefes almaya devam et.', ru: 'Напряги живот и ягодицы, продолжай дышать.', ka: 'მუცელი და დუნდულები დაძაბე, სუნთქვა გააგრძელე.' }
  },
  climber: {
    type: 'time', base: 25, tempo: 0.8, impact: 1, met: 8, view: 'side',
    poses: [
      { x: 95.3, y: 152.8, t: 112.75, w1: [138, 181], wb: 'up', a1: [98, 174], a2: [40, 176], ab: [1, -1], f1: 40, f2: 20 },
      { x: 95.3, y: 152.8, t: 112.75, w1: [138, 181], wb: 'up', a1: [40, 176], a2: [98, 174], ab: [1, -1], f1: 20, f2: 40 }],
    n: { tr: 'Mountain Climber (Dağcı)', ru: 'Скалолаз', ka: 'ალპინისტი' },
    d: { tr: 'Şınav pozisyonunda dizlerini sırayla hızlıca göğsüne doğru çek.', ru: 'В упоре лёжа поочерёдно и быстро подтягивай колени к груди.', ka: 'აზიდვის პოზიციაში მონაცვლეობით და სწრაფად მიიტანე მუხლები მკერდთან.' },
    tip: { tr: 'Kalçanı omuz hizasında tut, eller sabit.', ru: 'Таз на уровне плеч, руки неподвижны.', ka: 'მენჯი მხრების დონეზე, ხელები უძრავად.' }
  },
  bridge: {
    type: 'reps', base: 12, tempo: 2.4, impact: 0, met: 3.5, view: 'side',
    poses: [
      { ...LIE_KNEES, ua1: 90, la1: 90, ua2: 90, la2: 90 },
      { ...LIE_KNEES, x: 88, y: 153, t: -56.6, ua1: 90, la1: 90, ua2: 90, la2: 90 }],
    n: { tr: 'Kalça Köprüsü', ru: 'Ягодичный мостик', ka: 'მენჯის ხიდი' },
    d: { tr: 'Sırtüstü yat, dizler bükülü, ayaklar yerde. Kalçanı sıkarak omuzdan dize düz bir çizgi oluşana kadar kaldır, yavaşça indir.', ru: 'Лёжа на спине, колени согнуты, стопы на полу. Сжимая ягодицы, подними таз до прямой линии от плеч до колен, медленно опусти.', ka: 'დაწექი ზურგზე, მუხლები მოხრილი, ტერფები იატაკზე. დუნდულების დაძაბვით ასწიე მენჯი, სანამ მხრებიდან მუხლებამდე სწორი ხაზი არ შეიქმნება, ნელა დაუშვი.' },
    tip: { tr: 'Yukarıda 1 saniye bekle, belini aşırı bükme.', ru: 'Задержись наверху на секунду, не прогибай поясницу.', ka: 'ზემოთ 1 წამით გაჩერდი, წელი ზედმეტად არ მოხარო.' }
  },
  crunch: {
    type: 'reps', base: 14, tempo: 2, impact: 0, met: 3.8, view: 'side',
    poses: [
      { ...LIE_KNEES, ua1: 90, la1: 90, ua2: 90, la2: 90 },
      { ...LIE_KNEES, t: -122, hd: -112, ua1: 104, la1: 104, ua2: 104, la2: 104 }],
    n: { tr: 'Mekik (Crunch)', ru: 'Скручивания', ka: 'პრესი (კრანჩი)' },
    d: { tr: 'Sırtüstü, dizler bükülü. Karın kaslarınla omuzlarını yerden kaldır, ellerin dizlere uzansın, yavaşça geri in.', ru: 'Лёжа на спине, колени согнуты. Мышцами живота оторви плечи от пола, тянись руками к коленям, медленно опустись.', ka: 'ზურგზე წოლით, მუხლები მოხრილი. მუცლის კუნთებით მხრები იატაკს მოსწყვიტე, ხელები მუხლებისკენ გაიწოდე, ნელა დაბრუნდი.' },
    tip: { tr: 'Boynunu çekme, çenenle göğsün arasında yumruk kadar boşluk bırak.', ru: 'Не тяни шею, между подбородком и грудью — расстояние в кулак.', ka: 'კისერს ნუ ექაჩები, ნიკაპსა და მკერდს შორის მუშტის ზომის მანძილი დატოვე.' }
  },
  superman: {
    type: 'reps', base: 12, tempo: 2.4, impact: 0, met: 3.5, view: 'side',
    poses: [
      { x: 100, y: 178, t: 90, hd: 90, ua1: 90, la1: 90, ua2: 90, la2: 90, th1: -90, sh1: -90, f1: -90, th2: -90, sh2: -90, f2: -90 },
      { x: 100, y: 178, t: 100, hd: 106, ua1: 108, la1: 110, ua2: 108, la2: 110, th1: -99, sh1: -101, f1: -101, th2: -99, sh2: -101, f2: -101 }],
    n: { tr: 'Superman', ru: 'Супермен', ka: 'სუპერმენი' },
    d: { tr: 'Yüzüstü uzan, kollar önde. Kollarını, göğsünü ve bacaklarını aynı anda yerden kaldır, 1 sn tut, indir.', ru: 'Лёжа на животе, руки вытянуты вперёд. Одновременно подними руки, грудь и ноги, задержись на секунду, опусти.', ka: 'დაწექი მუცელზე, ხელები წინ. ერთდროულად ასწიე ხელები, მკერდი და ფეხები, 1 წამით გაჩერდი, დაუშვი.' },
    tip: { tr: 'Bakışın yere dönük olsun, boynunu zorlamadan.', ru: 'Смотри в пол, не запрокидывай голову.', ka: 'იატაკს უყურე, თავი უკან არ გადაწიო.' }
  },
  calf: {
    type: 'reps', base: 16, tempo: 1.6, impact: 0, met: 3, view: 'side',
    poses: [
      { ...STAND, ua1: 4, la1: 4, ua2: 4, la2: 4 },
      { x: 100, y: 113, f1: 52, f2: 52, ua1: 4, la1: 4, ua2: 4, la2: 4 }],
    n: { tr: 'Parmak Ucunda Yükselme', ru: 'Подъёмы на носки', ka: 'თითებზე აწევა' },
    d: { tr: 'Dik dur, topuklarını kaldırıp parmak uçlarında yüksel, yavaşça indir. Dengen için duvara tutunabilirsin.', ru: 'Стоя прямо, поднимись на носки и медленно опустись. Для равновесия можно держаться за стену.', ka: 'დადექი სწორად, ქუსლები ასწიე და თითებზე აიწიე, ნელა დაეშვი. წონასწორობისთვის კედელს შეგიძლია მოეჭიდო.' },
    tip: { tr: 'Yukarıda bir an dur, inişi yavaş yap.', ru: 'Наверху задержись, опускайся медленно.', ka: 'ზემოთ წამით გაჩერდი, ნელა დაეშვი.' }
  },
  sidelift: {
    type: 'reps', base: 12, side: 1, tempo: 1.8, impact: 0, met: 3, view: 'front',
    poses: [
      { ...STAND, th1: 3, sh1: 3, th2: -3, sh2: -3, ua1: 35, la1: -40, ua2: -35, la2: 40 },
      { x: 97, y: 120, t: 186, hd: 182, th1: 42, sh1: 42, th2: -3, sh2: -3, ua1: 35, la1: -40, ua2: -35, la2: 40 }],
    n: { tr: 'Yana Bacak Kaldırma', ru: 'Отведение ноги в сторону', ka: 'ფეხის გვერდზე აწევა' },
    d: { tr: 'Ellerin belinde, dik dur. Bir bacağını düz şekilde yana kaldır ve kontrollü indir.', ru: 'Руки на поясе, стой прямо. Отведи прямую ногу в сторону и под контролем верни.', ka: 'ხელები წელზე, დადექი სწორად. გაშლილი ფეხი გვერდზე ასწიე და კონტროლით დაუშვი.' },
    tip: { tr: 'Gövdeni fazla yana yatırma; ayak ucu öne baksın.', ru: 'Не наклоняй сильно корпус; носок смотрит вперёд.', ka: 'ტანი ზედმეტად გვერდზე არ გადახარო; ფეხის წვერი წინ იყურებოდეს.' }
  },
  birddog: {
    type: 'reps', base: 10, side: 1, tempo: 2.6, impact: 0, met: 3, view: 'side',
    poses: [
      { x: 85, y: 148, t: 110, ua1: 0, la1: 0, ua2: 0, la2: 0, th1: 0, sh1: -90, f1: -100, th2: 0, sh2: -90, f2: -100 },
      { x: 85, y: 148, t: 104, ua2: 0, la2: 0, ua1: 98, la1: 98, th1: 0, sh1: -90, f1: -100, th2: -96, sh2: -96, f2: -100 }],
    n: { tr: 'Bird Dog (Kuş-Köpek)', ru: 'Птица-собака', ka: 'ჩიტი-ძაღლი' },
    d: { tr: 'Dört ayak pozisyonunda, bir kolunu öne ve karşı bacağını geriye uzat, 2 sn tut, değiştir.', ru: 'Стоя на четвереньках, вытяни одну руку вперёд, а противоположную ногу назад, задержись на 2 сек, смени сторону.', ka: 'ოთხზე მდგომარე, ერთი ხელი წინ გაიწოდე, საპირისპირო ფეხი კი უკან, 2 წამით გაჩერდი, მხარე შეცვალე.' },
    tip: { tr: 'Sırtın masa gibi düz kalsın, kalçanı döndürme.', ru: 'Спина ровная, как стол, таз не разворачивай.', ka: 'ზურგი მაგიდასავით სწორი, მენჯი არ შეატრიალო.' }
  },
  burpee: {
    type: 'reps', base: 8, tempo: 3.4, impact: 1, met: 10, view: 'side', weights: [1, 1, 0.8, 1, 0.7, 0.7],
    poses: [
      { ...STAND, a1: [100, 180] },
      { x: 84, y: 156, t: 115, a1: [100, 180], ab: [1, -1], w1: [128, 181], wb: 'back' },
      { ...PUSH_UP, x: 85.3, a1: [30, 176], a2: [33, 176], ab: [1, -1], w1: [128, 181], wb: 'back' },
      { x: 84, y: 156, t: 115, a1: [100, 180], ab: [1, -1], w1: [128, 181], wb: 'back' },
      { ...STAND, a1: [100, 180], ua1: 20, la1: 20, ua2: 20, la2: 20 },
      { x: 100, y: 102, f1: 30, f2: 30, ua1: 168, la1: 175, ua2: 168, la2: 175 }],
    n: { tr: 'Burpee', ru: 'Бёрпи', ka: 'ბერპი' },
    d: { tr: 'Çömel, ellerini yere koy, ayaklarını geriye atıp şınav pozisyonuna geç, geri topla, kalk ve zıpla.', ru: 'Присядь, поставь руки на пол, отпрыгни ногами в планку, вернись в присед, встань и выпрыгни.', ka: 'ჩაჯექი, ხელები იატაკზე დადე, ფეხები უკან გადაისროლე აზიდვის პოზიციაში, დააბრუნე, ადექი და ახტი.' },
    tip: { tr: 'Hızdan önce düzgün form; yorulunca zıplamayı atla.', ru: 'Сначала техника, потом скорость; устал — пропусти прыжок.', ka: 'ჯერ სწორი ტექნიკა, მერე სიჩქარე; თუ დაიღალე, ხტომა გამოტოვე.' }
  },
  fold: {
    type: 'time', base: 30, tempo: 4, impact: 0, met: 2.3, view: 'side',
    poses: [
      { ...STAND, a1: [100, 180], ua1: 170, la1: 175, ua2: 170, la2: 175 },
      { x: 88, y: 122, t: 45, hd: 30, a1: [100, 180], w1: [106, 179], wb: 'fwd' }],
    n: { tr: 'Öne Eğilme Esnetmesi', ru: 'Наклон вперёд (растяжка)', ka: 'წინ დახრა (გაჭიმვა)' },
    d: { tr: 'Kollarını yukarı uzat, sonra kalçadan katlanarak öne eğil ve elleri ayaklara doğru sarkıt. Rahat nefes al.', ru: 'Потянись руками вверх, затем наклонись вперёд от таза и опусти руки к стопам. Дыши спокойно.', ka: 'ხელები ზემოთ გაიწიე, მერე მენჯიდან წინ დაიხარე და ხელები ტერფებისკენ ჩამოუშვი. მშვიდად ისუნთქე.' },
    tip: { tr: 'Dizlerini hafif bükebilirsin; zorlamadan esnet.', ru: 'Колени можно слегка согнуть; тянись без боли.', ka: 'მუხლები ოდნავ შეგიძლია მოხარო; გაიჭიმე ძალის გარეშე.' }
  }
};
