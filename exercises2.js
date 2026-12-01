// Focus-area exercises + body-area tags for every exercise.
Object.assign(EXERCISES, {
  donkeykick: {
    type: 'reps', base: 12, side: 1, tempo: 1.8, impact: 0, met: 3.5, view: 'side',
    poses: [
      { x: 85, y: 148, t: 110, ua1: 0, la1: 0, ua2: 0, la2: 0, th1: 0, sh1: -90, f1: -100, th2: 0, sh2: -90, f2: -100 },
      { x: 85, y: 148, t: 112, ua1: 0, la1: 0, ua2: 0, la2: 0, th1: -108, sh1: -185, f1: -95, th2: 0, sh2: -90, f2: -100 }],
    n: { tr: 'Donkey Kick (Geri Tekme)', ru: 'Махи ногой назад на четвереньках', ka: 'ფეხის უკან აქნევა (დონკი ქიქი)' },
    d: { tr: 'Dört ayak pozisyonunda dizin 90° bükülü kalsın; ayak tabanını tavana doğru it, kalçanı sık, indir.', ru: 'На четвереньках, колено согнуто под 90°: толкай стопу к потолку, сжимая ягодицу, затем опусти.', ka: 'ოთხზე მდგომარე, მუხლი 90°-ზე მოხრილი: ტერფი ჭერისკენ აწიე, დუნდული დაძაბე და დაუშვი.' },
    tip: { tr: 'Belini çukurlaştırma, hareket kalçadan gelsin.', ru: 'Не прогибай поясницу, работают ягодицы.', ka: 'წელი არ ჩაზნიქო, მოძრაობა დუნდულიდან მოდის.' }
  },
  sumo: {
    type: 'reps', base: 14, tempo: 2.2, impact: 0, met: 5, view: 'front',
    poses: [
      { x: 100, y: 123, th1: 18, sh1: 18, th2: -18, sh2: -18, f1: 70, f2: -70, ua1: 35, la1: -40, ua2: -35, la2: 40 },
      { x: 100, y: 146, a1: [119, 180], a2: [81, 180], ab1: 'fwd', ab2: 'back', f1: 70, f2: -70, ua1: 35, la1: -40, ua2: -35, la2: 40 }],
    n: { tr: 'Sumo Squat', ru: 'Сумо-приседания', ka: 'სუმო ჩაჯდომა' },
    d: { tr: 'Ayakları geniş aç, parmak uçları dışarı baksın. Dizleri dışa iterek çömel, kalça ve iç bacakla kalk.', ru: 'Ноги широко, носки развёрнуты наружу. Приседай, разводя колени в стороны, вставай за счёт ягодиц и внутренней поверхности бёдер.', ka: 'ფეხები ფართოდ, თითები გარეთ. ჩაჯექი, მუხლები გარეთ გაწიე და დუნდულებითა და თეძოს შიგნითა კუნთებით ადექი.' },
    tip: { tr: 'Gövden dik kalsın, dizler içe kapanmasın.', ru: 'Корпус прямо, колени не сводятся внутрь.', ka: 'ტანი სწორად, მუხლები შიგნით არ მოიხაროს.' }
  },
  twist: {
    type: 'reps', base: 16, tempo: 1.4, impact: 0, met: 3.8, view: 'side',
    poses: [
      { x: 100, y: 176, t: -160, hd: -170, a1: [146, 178], ab: 'up', ua1: 135, la1: 80, ua2: 150, la2: 95 },
      { x: 100, y: 176, t: -156, hd: -165, a1: [146, 178], ab: 'up', ua1: 45, la1: 20, ua2: 70, la2: 40 }],
    n: { tr: 'Russian Twist (Bel Çevirme)', ru: 'Русские скручивания', ka: 'რუსული ტვისტი (წელის ბრუნვა)' },
    d: { tr: 'Otur, dizler bükülü, gövdeni hafif geriye yasla. Ellerini birleştirip gövdeni sırayla sağa ve sola çevir.', ru: 'Сядь, колени согнуты, слегка отклони корпус назад. Сцепи руки и поочерёдно поворачивай корпус вправо и влево.', ka: 'დაჯექი, მუხლები მოხრილი, ტანი ოდნავ უკან გადახარე. ხელები შეაერთე და ტანი მონაცვლეობით მარჯვნივ და მარცხნივ მოაბრუნე.' },
    tip: { tr: 'Zorlanırsan ayaklar yerde kalsın; dönüş gövdeden olsun, sadece kollardan değil.', ru: 'Если тяжело — стопы на полу; поворачивай корпус, а не только руки.', ka: 'თუ გიჭირს, ტერფები იატაკზე დატოვე; ბრუნავს ტანი და არა მხოლოდ ხელები.' }
  },
  legraise: {
    type: 'reps', base: 12, tempo: 2.6, impact: 0, met: 3.8, view: 'side',
    poses: [
      { x: 100, y: 178, t: -90, hd: -90, ua1: 90, la1: 90, ua2: 90, la2: 90, th1: 93, sh1: 93, th2: 93, sh2: 94 },
      { x: 100, y: 178, t: -90, hd: -90, ua1: 90, la1: 90, ua2: 90, la2: 90, th1: 170, sh1: 172, th2: 170, sh2: 173 }],
    n: { tr: 'Bacak Kaldırma', ru: 'Подъёмы ног лёжа', ka: 'ფეხების აწევა წოლით' },
    d: { tr: 'Sırtüstü yat, eller yanda. Bacaklarını düz şekilde dik olana kadar kaldır, yere değdirmeden yavaşça indir.', ru: 'Лёжа на спине, руки вдоль тела. Подними прямые ноги вертикально и медленно опусти, не касаясь пола.', ka: 'დაწექი ზურგზე, ხელები გვერდებზე. გაშლილი ფეხები ვერტიკალურად ასწიე და ნელა დაუშვი, იატაკს არ შეახო.' },
    tip: { tr: 'Belin yere yapışık kalsın; gerekirse dizleri hafif bük.', ru: 'Поясница прижата к полу; при необходимости слегка согни колени.', ka: 'წელი იატაკზე მიკრული უნდა იყოს; საჭიროების შემთხვევაში მუხლები ოდნავ მოხარე.' }
  },
  pike: {
    type: 'reps', base: 8, tempo: 2.2, impact: 0, met: 5, view: 'side',
    poses: [
      { x: 92, y: 122, t: 50, hd: 40, w1: [138, 181], wb: [-1, -1], a1: [66, 178], ab: 'fwd', f1: 90, f2: 90 },
      { x: 94, y: 121, t: 36, hd: 26, w1: [138, 181], wb: [-1, -1], a1: [66, 178], ab: 'fwd', f1: 90, f2: 90 }],
    n: { tr: 'Pike Şınav (Omuz)', ru: 'Отжимания «пайк» (плечи)', ka: 'პაიკ აზიდვა (მხრები)' },
    d: { tr: 'Kalçanı yukarı kaldırıp ters V şekli yap. Dirsekleri bükerek başını ellerinin arasına doğru indir, geri it.', ru: 'Подними таз, образуя перевёрнутую «V». Сгибая локти, опусти голову между ладонями и выжми себя обратно.', ka: 'მენჯი ასწიე და შექმენი შებრუნებული „V“. იდაყვების მოხრით თავი ხელებს შორის დაუშვი და უკან ააწიე.' },
    tip: { tr: 'Zor gelirse ayaklarını ellerine yaklaştır.', ru: 'Если тяжело, поставь стопы ближе к рукам.', ka: 'თუ რთულია, ტერფები ხელებთან ახლოს დადგი.' }
  }
});

// body areas each exercise trains (used for focus finishers + library filter)
const AREAS = ['glute', 'belly', 'arms', 'chest', 'legs', 'back'];
const AREA_ICON = { glute: '🍑', belly: '⏳', arms: '💪', chest: '🛡️', legs: '🦵', back: '🧍' };
const TAGS = {
  march: ['legs'], armcircle: ['arms'], jack: ['legs'], highknee: ['legs', 'belly'],
  squat: ['legs', 'glute'], jumpsquat: ['legs', 'glute'], lunge: ['legs', 'glute'],
  pushup: ['chest', 'arms'], kneepush: ['chest', 'arms'], plank: ['belly', 'back'], climber: ['belly', 'legs'],
  bridge: ['glute', 'back'], crunch: ['belly'], superman: ['back', 'glute'], calf: ['legs'],
  sidelift: ['glute', 'legs'], birddog: ['back', 'belly'], burpee: ['legs', 'chest'], fold: ['back', 'legs'],
  donkeykick: ['glute'], sumo: ['glute', 'legs'], twist: ['belly'], legraise: ['belly'], pike: ['arms', 'chest']
};
// best focus exercises per area, in order of preference
const FOCUS_POOL = {
  glute: ['donkeykick', 'bridge', 'sumo', 'sidelift'],
  belly: ['twist', 'legraise', 'crunch', 'plank'],
  arms: ['pike', 'kneepush', 'pushup', 'armcircle'],
  chest: ['pushup', 'kneepush', 'pike'],
  legs: ['sumo', 'lunge', 'calf', 'squat'],
  back: ['superman', 'birddog', 'bridge']
};
const REC_FOCUS = { f: ['glute', 'belly', 'legs'], m: ['chest', 'arms', 'belly'] };

Object.assign(I18N.tr, {
  areas: { glute: 'Kalça', belly: 'Bel & karın', arms: 'Kol & omuz', chest: 'Göğüs', legs: 'Bacak', back: 'Sırt & duruş' },
  focus: 'Odak bölgeler', focusHint: 'En fazla 3 bölge seç',
  recF: 'Kadınlar için önerimiz: kalça, bel ve bacak — sıkılaşma ve şekillenme için. İstediğin gibi değiştirebilirsin.',
  recM: 'Erkekler için önerimiz: göğüs, kol ve karın — üst vücut gücü ve sıkı bir karın için. İstediğin gibi değiştirebilirsin.',
  focusBlock: 'Bölge odaklı', all: 'Tümü',
  sexTipF: 'Kadın vücudunda yağ daha çok kalça ve bacakta depolanır; bölgesel hareketler + düzenli kardiyo en iyi sonucu verir.',
  sexTipM: 'Erkeklerde yağ daha çok karın bölgesinde toplanır; güç hareketleri + kardiyo bel çevresini inceltir.'
});
Object.assign(I18N.ru, {
  areas: { glute: 'Ягодицы', belly: 'Талия и пресс', arms: 'Руки и плечи', chest: 'Грудь', legs: 'Ноги', back: 'Спина и осанка' },
  focus: 'Зоны акцента', focusHint: 'Выбери до 3 зон',
  recF: 'Рекомендуем для женщин: ягодицы, талия и ноги — для подтянутой фигуры. Можно изменить по желанию.',
  recM: 'Рекомендуем для мужчин: грудь, руки и пресс — сила верхней части тела и плоский живот. Можно изменить по желанию.',
  focusBlock: 'Акцент на зоны', all: 'Все',
  sexTipF: 'У женщин жир чаще откладывается на бёдрах и ягодицах; упражнения на эти зоны + регулярное кардио дают лучший результат.',
  sexTipM: 'У мужчин жир чаще скапливается на животе; силовые упражнения + кардио уменьшают объём талии.'
});
Object.assign(I18N.ka, {
  areas: { glute: 'დუნდულები', belly: 'წელი და მუცელი', arms: 'ხელები და მხრები', chest: 'მკერდი', legs: 'ფეხები', back: 'ზურგი და პოზა' },
  focus: 'აქცენტის ზონები', focusHint: 'აირჩიე მაქსიმუმ 3 ზონა',
  recF: 'ქალებისთვის გირჩევთ: დუნდულები, წელი და ფეხები — მოჭიმული ფიგურისთვის. შეგიძლია სურვილისამებრ შეცვალო.',
  recM: 'მამაკაცებისთვის გირჩევთ: მკერდი, ხელები და მუცელი — ზედა სხეულის ძალისა და ბრტყელი მუცლისთვის. შეგიძლია სურვილისამებრ შეცვალო.',
  focusBlock: 'ზონებზე აქცენტი', all: 'ყველა',
  sexTipF: 'ქალებში ცხიმი უფრო ხშირად თეძოებსა და დუნდულებზე გროვდება; ამ ზონების ვარჯიში + რეგულარული კარდიო საუკეთესო შედეგს იძლევა.',
  sexTipM: 'მამაკაცებში ცხიმი უფრო ხშირად მუცელზე გროვდება; ძალისმიერი ვარჯიში + კარდიო წელის გარშემოწერილობას ამცირებს.'
});
