// FORMA 30 — goal, nutrition, measurements, habits, achievements, settings.
// Loaded before app.js; uses its globals (S, t, save, ...) only inside functions.
Object.assign(I18N.tr, {
  goalTab: 'Hedef', goalTitle: 'Hedefim', targetW: 'Hedef kilo (kg)', pace: 'Haftalık hız', paceN: ['Yavaş', 'Önerilen', 'Hızlı'],
  sugLose: 'Önerimiz: ilk hedef {kg} kg. Kilonun %5–10\'unu vermek bile tansiyon, kan şekeri ve eklemlerde belirgin fark yaratır. Ulaşınca yeni hedef koyarsın.',
  sugGain: 'Önerimiz: {kg} kg — boyuna göre sağlıklı aralığın alt sınırı.',
  sugKeep: 'Kilon sağlıklı aralıkta. Hedef: kilonu korurken sıkılaşmak ve güçlenmek.',
  setGoal: 'Hedefi kaydet', kgLeft: '{x} kg kaldı', reached: 'Hedefe ulaştın! 🎉 Yeni bir hedef koy.', keepMode: 'Koruma modu',
  eta: 'Tahmini varış: {d} (~{w} hafta)', trend: 'Gerçek hızın: {x} kg/hafta', trendGood: 'Doğru yoldasın, böyle devam! 💪',
  trendBad: 'Son haftalar ters yönde gitti — panik yok. Kalori hedefine ve günlük adımlarına odaklan.', trendWait: 'Tahmin için en az 2 haftalık tartı gerekiyor.',
  nutrition: 'Günlük beslenme planın', kcalTarget: 'Günlük kalori hedefi', bmr: 'Bazal metabolizma', tdee: 'Günlük harcaman',
  protein: 'Protein', water: 'Su', steps: 'Adım', glasses: '{n} bardak',
  kcalLose: 'Günlük ~{d} kcal açık ≈ haftada {x} kg kayıp. Hesap: Mifflin-St Jeor formülü.', kcalGain: 'Günlük ~{d} kcal fazla ≈ haftada {x} kg artış.', kcalKeep: 'Bu kadar yersen kilon sabit kalır.',
  kcalFloor: 'Güvenlik için günlük alım {x} kcal\'ın altına indirilmedi.',
  plate: 'Tabak kuralı', plateV: 'Sebze & salata', plateP: 'Protein', plateC: 'Tam tahıl / patates',
  tipsLose: ['Her öğünde protein ye: tok tutar, kas kaybını önler.', 'Şekerli içecek ve meyve suyu yerine su, ayran veya şekersiz çay.', 'Yavaş ye — doyma hissi yaklaşık 20 dakikada gelir.', 'Ekmek, hamur işi ve tatlıyı azalt; tamamen yasaklama.', 'Akşam yemeğini yatmadan 2–3 saat önce bitir.', 'Günde 7–8 saat uyu: uykusuzluk iştahı artırır.'],
  tipsGain: ['Günde 3 ana öğün + 2 ara öğün ye.', 'Kuruyemiş, fıstık ezmesi, zeytinyağı, peynir, yumurta gibi besleyici ve kalorisi yoğun yiyecekler seç.', 'Antrenmandan sonra protein + karbonhidrat (ör. yoğurt + yulaf).', 'Öğün atlama; iştahın yoksa sıvı kaloriler (süt, smoothie) yardımcı olur.'],
  measure: 'Vücut ölçüleri', measHint: 'Haftada bir mezura ile ölç — kilo değişmese bile santimler değişir.',
  waist: 'Bel', hip: 'Kalça', arm: 'Kol', thigh: 'Uyluk', saveMeas: 'Ölçüleri kaydet',
  whtr: 'Bel / boy oranı', whr: 'Bel / kalça oranı', rOk: 'İyi', rMid: 'Dikkat', rHigh: 'Yüksek risk',
  habits: 'Günlük alışkanlıklar', hSteps: '{n} adım yürüdüm', hSleep: '7+ saat uyudum', hSugar: 'Şekersiz gün', hVeg: 'Öğünlerde sebze yedim',
  weekSum: 'Son 7 gün', workouts: 'antrenman', goalMini: 'Hedef: {g} kg',
  ach: 'Rozetler', achNew: 'Yeni rozet: {n}',
  achs: { first: 'İlk antrenman', streak3: '3 gün üst üste', streak7: '7 gün üst üste', w10: '10 antrenman', w20: '20 antrenman', w30: '30 gün tamam', kcal1k: '1000 kcal yakıldı', kcal5k: '5000 kcal yakıldı', kg1: 'Hedefe 1 kg yaklaştın', kg5: 'Hedefe 5 kg yaklaştın', goal: 'Hedefe ulaştın', water7: '7 gün su hedefi', meas: 'İlk ölçüm', lvl2: '2. seviye' },
  fbQ: 'Bugünkü antrenman nasıldı?', fb: ['Kolay 😎', 'Tam kıvamında 👍', 'Zordu 🥵'],
  fbEasy: 'Sonraki antrenmanlarda tekrarlar biraz artırılacak.', fbHard: 'Sonraki antrenmanlarda tekrarlar biraz azaltılacak.', fbOk: 'Süper, aynen devam!',
  nextLevel: 'Seviye {n} challenge\'ını başlat', nextLevelD: 'Yeni program güncel kilona göre hazırlanır, tekrarlar %15 artar.', levelN: 'Seviye {n}',
  settings: 'Ayarlar', voice: 'Sesli yönlendirme', voiceNA: 'Cihazında bu dil için ses yok; bip sesleri kullanılacak.',
  remind: 'Günlük hatırlatıcı', remindD: 'Seçtiğin saatte her gün tekrar eden bir antrenman etkinliğini Google Takvim\'e ekler.', addCal: 'Google Takvim\'e ekle',
  backup: 'Yedeği indir', restore: 'Yedeği yükle', restoreOk: 'Yedek yüklendi ✓', restoreBad: 'Dosya okunamadı', backupD: 'Veriler yalnızca bu telefonda saklanır. Telefon değiştirirken yedeği indir, yeni telefonda yükle.',
  calText: 'FORMA 30 — antrenman zamanı 💪'
});
Object.assign(I18N.ru, {
  goalTab: 'Цель', goalTitle: 'Моя цель', targetW: 'Целевой вес (кг)', pace: 'Темп в неделю', paceN: ['Медленно', 'Рекомендуем', 'Быстро'],
  sugLose: 'Рекомендуем первую цель — {kg} кг. Даже минус 5–10% веса заметно улучшают давление, сахар в крови и состояние суставов. Достигнешь — поставишь новую.',
  sugGain: 'Рекомендуем {kg} кг — нижняя граница здорового веса для твоего роста.',
  sugKeep: 'Твой вес в норме. Цель — сохранить его, стать подтянутее и сильнее.',
  setGoal: 'Сохранить цель', kgLeft: 'Осталось {x} кг', reached: 'Цель достигнута! 🎉 Поставь новую.', keepMode: 'Режим поддержания',
  eta: 'Ожидаемая дата: {d} (~{w} нед.)', trend: 'Твой реальный темп: {x} кг/нед.', trendGood: 'Ты на верном пути, так держать! 💪',
  trendBad: 'Последние недели пошли в обратную сторону — без паники. Сосредоточься на калориях и шагах.', trendWait: 'Для прогноза нужны взвешивания минимум за 2 недели.',
  nutrition: 'Твой план питания на день', kcalTarget: 'Калорий в день', bmr: 'Базовый обмен', tdee: 'Расход за день',
  protein: 'Белок', water: 'Вода', steps: 'Шаги', glasses: '{n} стаканов',
  kcalLose: 'Дефицит ~{d} ккал в день ≈ минус {x} кг в неделю. Расчёт по формуле Миффлина — Сан Жеора.', kcalGain: 'Профицит ~{d} ккал в день ≈ плюс {x} кг в неделю.', kcalKeep: 'При таком питании вес останется стабильным.',
  kcalFloor: 'Для безопасности калорийность не опускается ниже {x} ккал.',
  plate: 'Правило тарелки', plateV: 'Овощи и салат', plateP: 'Белок', plateC: 'Цельные злаки / картофель',
  tipsLose: ['Ешь белок в каждый приём пищи: он насыщает и сохраняет мышцы.', 'Замени сладкие напитки и соки водой, айраном или чаем без сахара.', 'Ешь медленно — сытость приходит примерно через 20 минут.', 'Сократи хлеб, выпечку и сладкое, но не запрещай полностью.', 'Ужинай за 2–3 часа до сна.', 'Спи 7–8 часов: недосып усиливает аппетит.'],
  tipsGain: ['Ешь 3 основных приёма пищи + 2 перекуса.', 'Выбирай питательные калорийные продукты: орехи, арахисовую пасту, оливковое масло, сыр, яйца.', 'После тренировки — белок + углеводы (например, йогурт с овсянкой).', 'Не пропускай еду; если нет аппетита, помогут жидкие калории (молоко, смузи).'],
  measure: 'Объёмы тела', measHint: 'Измеряй сантиметровой лентой раз в неделю — объёмы меняются, даже когда вес стоит.',
  waist: 'Талия', hip: 'Бёдра', arm: 'Рука', thigh: 'Бедро', saveMeas: 'Сохранить объёмы',
  whtr: 'Талия / рост', whr: 'Талия / бёдра', rOk: 'Хорошо', rMid: 'Внимание', rHigh: 'Высокий риск',
  habits: 'Привычки дня', hSteps: 'Прошёл(а) {n} шагов', hSleep: 'Спал(а) 7+ часов', hSugar: 'День без сахара', hVeg: 'Ел(а) овощи',
  weekSum: 'Последние 7 дней', workouts: 'тренировок', goalMini: 'Цель: {g} кг',
  ach: 'Награды', achNew: 'Новая награда: {n}',
  achs: { first: 'Первая тренировка', streak3: '3 дня подряд', streak7: '7 дней подряд', w10: '10 тренировок', w20: '20 тренировок', w30: '30 дней пройдено', kcal1k: '1000 ккал сожжено', kcal5k: '5000 ккал сожжено', kg1: '1 кг к цели', kg5: '5 кг к цели', goal: 'Цель достигнута', water7: '7 дней нормы воды', meas: 'Первый замер', lvl2: 'Уровень 2' },
  fbQ: 'Как прошла тренировка?', fb: ['Легко 😎', 'В самый раз 👍', 'Тяжело 🥵'],
  fbEasy: 'В следующих тренировках повторений станет немного больше.', fbHard: 'В следующих тренировках повторений станет немного меньше.', fbOk: 'Отлично, продолжай в том же духе!',
  nextLevel: 'Начать челлендж уровня {n}', nextLevelD: 'Новая программа рассчитывается по текущему весу, повторений на 15% больше.', levelN: 'Уровень {n}',
  settings: 'Настройки', voice: 'Голосовые подсказки', voiceNA: 'На устройстве нет голоса для этого языка — будут звуковые сигналы.',
  remind: 'Ежедневное напоминание', remindD: 'Добавляет в Google Календарь ежедневное событие тренировки в выбранное время.', addCal: 'Добавить в Google Календарь',
  backup: 'Скачать копию', restore: 'Загрузить копию', restoreOk: 'Копия загружена ✓', restoreBad: 'Не удалось прочитать файл', backupD: 'Данные хранятся только на этом телефоне. При смене телефона скачай копию и загрузи её на новом.',
  calText: 'FORMA 30 — время тренировки 💪'
});
Object.assign(I18N.ka, {
  goalTab: 'მიზანი', goalTitle: 'ჩემი მიზანი', targetW: 'სამიზნე წონა (კგ)', pace: 'კვირის ტემპი', paceN: ['ნელა', 'რეკომენდებული', 'სწრაფად'],
  sugLose: 'გირჩევთ პირველ მიზნად {kg} კგ-ს. წონის 5–10%-ით კლებაც კი შესამჩნევად აუმჯობესებს წნევას, სისხლში შაქარს და სახსრებს. მიაღწევ — ახალ მიზანს დაისახავ.',
  sugGain: 'გირჩევთ {kg} კგ-ს — შენი სიმაღლისთვის ჯანსაღი წონის ქვედა ზღვარს.',
  sugKeep: 'შენი წონა ნორმაშია. მიზანი: წონის შენარჩუნება, მოჭიმვა და ძალის მომატება.',
  setGoal: 'მიზნის შენახვა', kgLeft: 'დარჩა {x} კგ', reached: 'მიზანს მიაღწიე! 🎉 დაისახე ახალი.', keepMode: 'შენარჩუნების რეჟიმი',
  eta: 'სავარაუდო თარიღი: {d} (~{w} კვირა)', trend: 'შენი რეალური ტემპი: {x} კგ/კვირა', trendGood: 'სწორ გზაზე ხარ, ასე გააგრძელე! 💪',
  trendBad: 'ბოლო კვირებში საპირისპირო მიმართულებით წავიდა — პანიკა არ არის საჭირო. ყურადღება კალორიებსა და ნაბიჯებზე.', trendWait: 'პროგნოზისთვის საჭიროა მინიმუმ 2 კვირის აწონვები.',
  nutrition: 'შენი კვების გეგმა დღეში', kcalTarget: 'დღიური კალორია', bmr: 'ბაზალური ცვლა', tdee: 'დღიური ხარჯი',
  protein: 'ცილა', water: 'წყალი', steps: 'ნაბიჯი', glasses: '{n} ჭიქა',
  kcalLose: 'დღეში ~{d} კკალ დეფიციტი ≈ კვირაში {x} კგ კლება. გამოთვლა: მიფლინ-სან ჟეორის ფორმულა.', kcalGain: 'დღეში ~{d} კკალ ნამატი ≈ კვირაში {x} კგ მომატება.', kcalKeep: 'ამდენი კალორიით წონა სტაბილური დარჩება.',
  kcalFloor: 'უსაფრთხოებისთვის დღიური კალორია {x} კკალ-ზე ქვემოთ არ ჩამოდის.',
  plate: 'თეფშის წესი', plateV: 'ბოსტნეული და სალათი', plateP: 'ცილა', plateC: 'მთლიანი მარცვალი / კარტოფილი',
  tipsLose: ['ყოველ ჭამაზე მიიღე ცილა: გაძღომის შეგრძნებას იძლევა და კუნთს იცავს.', 'ტკბილი სასმელი და წვენი შეცვალე წყლით, მაწვნით ან უშაქრო ჩაით.', 'ნელა ჭამე — გაძღომის შეგრძნება დაახლოებით 20 წუთში მოდის.', 'შეამცირე პური, ცომეული და ტკბილეული, მაგრამ სრულად ნუ აიკრძალავ.', 'ვახშამი დაძინებამდე 2–3 საათით ადრე დაასრულე.', 'იძინე 7–8 საათი: უძილობა მადას ზრდის.'],
  tipsGain: ['ჭამე დღეში 3-ჯერ + 2 წახემსება.', 'აირჩიე ნოყიერი და კალორიული საკვები: თხილი, არაქისის კარაქი, ზეითუნის ზეთი, ყველი, კვერცხი.', 'ვარჯიშის შემდეგ — ცილა + ნახშირწყალი (მაგ., იოგურტი შვრიით).', 'ჭამა არ გამოტოვო; თუ მადა არ გაქვს, დაგეხმარება თხევადი კალორიები (რძე, სმუზი).'],
  measure: 'სხეულის ზომები', measHint: 'კვირაში ერთხელ გაიზომე სანტიმეტრით — წონა რომ არ იცვლებოდეს, სანტიმეტრები მაინც იცვლება.',
  waist: 'წელი', hip: 'თეძოები', arm: 'მკლავი', thigh: 'ბარძაყი', saveMeas: 'ზომების შენახვა',
  whtr: 'წელი / სიმაღლე', whr: 'წელი / თეძოები', rOk: 'კარგი', rMid: 'ყურადღება', rHigh: 'მაღალი რისკი',
  habits: 'დღის ჩვევები', hSteps: 'გავიარე {n} ნაბიჯი', hSleep: 'მეძინა 7+ საათი', hSugar: 'უშაქრო დღე', hVeg: 'ვჭამე ბოსტნეული',
  weekSum: 'ბოლო 7 დღე', workouts: 'ვარჯიში', goalMini: 'მიზანი: {g} კგ',
  ach: 'ჯილდოები', achNew: 'ახალი ჯილდო: {n}',
  achs: { first: 'პირველი ვარჯიში', streak3: '3 დღე ზედიზედ', streak7: '7 დღე ზედიზედ', w10: '10 ვარჯიში', w20: '20 ვარჯიში', w30: '30 დღე დასრულდა', kcal1k: '1000 კკალ დაიწვა', kcal5k: '5000 კკალ დაიწვა', kg1: 'მიზანთან 1 კგ-ით ახლოს', kg5: 'მიზანთან 5 კგ-ით ახლოს', goal: 'მიზანი მიღწეულია', water7: '7 დღე წყლის ნორმა', meas: 'პირველი გაზომვა', lvl2: 'მე-2 დონე' },
  fbQ: 'როგორი იყო დღევანდელი ვარჯიში?', fb: ['მარტივი 😎', 'ზუსტად კარგი 👍', 'რთული 🥵'],
  fbEasy: 'შემდეგ ვარჯიშებში გამეორებები ოდნავ გაიზრდება.', fbHard: 'შემდეგ ვარჯიშებში გამეორებები ოდნავ შემცირდება.', fbOk: 'შესანიშნავია, ასე გააგრძელე!',
  nextLevel: 'დაიწყე მე-{n} დონის ჩელენჯი', nextLevelD: 'ახალი პროგრამა მიმდინარე წონით დგება, გამეორებები 15%-ით მეტია.', levelN: 'დონე {n}',
  settings: 'პარამეტრები', voice: 'ხმოვანი მითითებები', voiceNA: 'მოწყობილობაზე ამ ენის ხმა არ არის — გამოყენებული იქნება ხმოვანი სიგნალები.',
  remind: 'ყოველდღიური შეხსენება', remindD: 'Google Calendar-ში ამატებს ყოველდღიურ ვარჯიშის მოვლენას არჩეულ დროს.', addCal: 'Google Calendar-ში დამატება',
  backup: 'ასლის ჩამოტვირთვა', restore: 'ასლის ატვირთვა', restoreOk: 'ასლი აიტვირთა ✓', restoreBad: 'ფაილი ვერ წაიკითხა', backupD: 'მონაცემები მხოლოდ ამ ტელეფონში ინახება. ტელეფონის შეცვლისას ჩამოტვირთე ასლი და ახალ ტელეფონზე ატვირთე.',
  calText: 'FORMA 30 — ვარჯიშის დროა 💪'
});

const PACES = { lose: [0.25, 0.5, 0.75], gain: [0.25, 0.4, 0.5] };
const ACH = [
  ['first', '👟'], ['streak3', '🔥'], ['streak7', '⚡'], ['w10', '🥉'], ['w20', '🥈'], ['w30', '🏆'],
  ['kcal1k', '🔥'], ['kcal5k', '🌋'], ['kg1', '📉'], ['kg5', '🎯'], ['goal', '👑'], ['water7', '💧'], ['meas', '📏'], ['lvl2', '🚀']
];

// ---------- goal & nutrition math ----------
function healthyRange(cm) { const m = cm / 100; return [r1(18.5 * m * m), r1(24.9 * m * m)]; }
function suggestGoal(kg, cm) {
  const [lo, hi] = healthyRange(cm);
  if (kg > hi) return Math.max(hi, Math.round(kg * 0.92));
  if (kg < lo) return Math.ceil(lo);
  return r1(kg);
}
function ensureGoal() {
  if (!S.p || S.goal) return;
  const kg = curWeight();
  S.goal = { kg: suggestGoal(kg, S.p.h), pace: 1, from: kg, set: today() };
  save();
}
function goalBase() { const g = S.goal.kg; return g < S.goal.from - 0.4 ? 'lose' : g > S.goal.from + 0.4 ? 'gain' : 'keep'; }
function goalDir() { const b = goalBase(); return b !== 'keep' && goalProgress().reached ? 'keep' : b; }
function goalRate() { const d = goalDir(); return d === 'keep' ? 0 : PACES[d][S.goal.pace ?? 1]; }
function nutrition() {
  const p = S.p, kg = curWeight(), dir = goalDir(), rate = goalRate();
  const bmr = 10 * kg + 6.25 * p.h - 5 * p.age + (p.sex === 'm' ? 5 : -161);
  const tdee = bmr * [1.3, 1.45, 1.6][p.lv ?? 0];
  const floor = p.sex === 'm' ? 1500 : 1200;
  let target = dir === 'lose' ? tdee - rate * 1100 : dir === 'gain' ? tdee + rate * 1100 : tdee;
  const floored = target < floor; if (floored) target = floor;
  const ref = Math.min(kg, 25 * Math.pow(p.h / 100, 2));
  const protein = Math.round((dir === 'gain' ? 1.8 * kg : dir === 'lose' ? 1.6 * ref : 1.4 * kg) / 5) * 5;
  const waterL = Math.min(3.5, Math.max(1.8, kg * 0.033));
  const b = bmiOf(kg, p.h);
  const steps = (b >= 35 || p.age >= 65) ? 6000 : dir === 'lose' ? 9000 : dir === 'gain' ? 6000 : 8000;
  const r50 = x => Math.round(x / 50) * 50;
  return { bmr: r50(bmr), tdee: r50(tdee), target: r50(target), diff: Math.round(Math.abs(tdee - target) / 50) * 50, floored, floor, protein, waterL: r1(waterL), glasses: Math.round(waterL / 0.25), steps, dir, rate };
}
function trendPerWeek() {
  const L = S.wlog.filter(x => dayDiff(x.d, today()) <= 49);
  if (L.length < 2 || dayDiff(L[0].d, L[L.length - 1].d) < 10) return null;
  const xs = L.map(x => dayDiff(L[0].d, x.d)), ys = L.map(x => x.kg);
  const mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length;
  let num = 0, den = 0; xs.forEach((x, i) => { num += (x - mx) * (ys[i] - my); den += (x - mx) ** 2; });
  return den ? r1(num / den * 7 * 10) / 10 : null;
}
function goalProgress() {
  const g = S.goal, c = curWeight(), total = Math.abs(g.from - g.kg), done = (g.from - c) * (g.kg < g.from ? 1 : -1);
  return { pct: total ? Math.max(0, Math.min(1, done / total)) : 1, left: r1(Math.abs(c - g.kg)), done: r1(Math.max(0, done)), reached: total > 0 && done >= total - 0.05 };
}

// ---------- habits ----------
function hab(d = today()) { S.hab = S.hab || {}; return S.hab[d] || (S.hab[d] = { w: 0, steps: 0, sleep: 0, sugar: 0, veg: 0 }); }
function habitsCard() {
  const n = nutrition(), H = hab();
  const glasses = Array.from({ length: n.glasses }, (_, i) => `<i class="${i < H.w ? 'on' : ''}"></i>`).join('');
  const chk = (k, label) => `<label class="hchk"><input type="checkbox" data-h="${k}" ${H[k] ? 'checked' : ''}><span>${label}</span></label>`;
  return `<section class="card habits"><div class="lbl">${t('habits')}</div>
    <div class="water"><button class="wbtn" data-w="-1" aria-label="−">−</button><div class="wmid"><b>💧 ${H.w}/${n.glasses}</b><small>${t('water')} · ${n.waterL} L</small><div class="glasses">${glasses}</div></div><button class="wbtn plus" data-w="1" aria-label="+">+</button></div>
    <div class="hgrid">${chk('steps', t('hSteps', { n: n.steps.toLocaleString() }))}${chk('sleep', t('hSleep'))}${chk('veg', t('hVeg'))}${chk('sugar', t('hSugar'))}</div></section>`;
}
function wireHabits(rerender) {
  app.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const H = hab(); H.w = Math.max(0, Math.min(20, H.w + +b.dataset.w)); save(); if (+b.dataset.w > 0) buzz(20); checkAch(); rerender(); });
  app.querySelectorAll('[data-h]').forEach(c => c.onchange = () => { hab()[c.dataset.h] = c.checked ? 1 : 0; save(); });
}

// ---------- weekly summary ----------
function weekSummary() {
  const from = addDays(today(), -6);
  const all = [...(S.hist || []).flatMap(h => h.log || []), ...Object.values(S.ch?.done || {})];
  const wk = all.filter(x => x.date >= from);
  const kcal = wk.reduce((a, x) => a + (x.kcal || 0), 0);
  const L = S.wlog, last = L[L.length - 1], prev = [...L].reverse().find(x => last && dayDiff(x.d, last.d) >= 6);
  const dw = last && prev ? r1(last.kg - prev.kg) : null;
  return `<div class="wsum"><div class="lbl">${t('weekSum')}</div><div class="wsr">
    <div><b>${wk.length}</b><span>${t('workouts')}</span></div><div><b>${kcal}</b><span>${t('kcal')}</span></div>
    <div><b class="${dw < 0 ? 'down' : dw > 0 ? 'up' : ''}">${dw == null ? '–' : (dw > 0 ? '+' : '') + dw}</b><span>kg</span></div></div></div>`;
}

// ---------- achievements ----------
function totals() {
  const h = S.hist || [];
  const cur = Object.values(S.ch?.done || {});
  return { workouts: h.reduce((a, x) => a + (x.log || []).length, 0) + cur.length, kcal: h.reduce((a, x) => a + (x.log || []).reduce((b, y) => b + y.kcal, 0), 0) + cur.reduce((a, x) => a + x.kcal, 0) };
}
function checkAch() {
  if (!S.p) return;
  S.ach = S.ach || {};
  const T_ = totals(), st = streak(), gp = S.goal ? goalProgress() : { done: 0, reached: false };
  const n = nutrition(), waterDays = Object.values(S.hab || {}).filter(x => x.w >= n.glasses).length;
  const cond = {
    first: T_.workouts >= 1, streak3: st >= 3, streak7: st >= 7, w10: T_.workouts >= 10, w20: T_.workouts >= 20, w30: Object.keys(S.ch?.done || {}).length >= 30 || (S.hist || []).some(x => (x.log || []).length >= 30),
    kcal1k: T_.kcal >= 1000, kcal5k: T_.kcal >= 5000, kg1: gp.done >= 1, kg5: gp.done >= 5, goal: gp.reached && goalBase() !== 'keep', water7: waterDays >= 7,
    meas: (S.meas || []).length > 0, lvl2: (S.ch?.lvl || 1) >= 2
  };
  const fresh = [];
  for (const [id] of ACH) if (cond[id] && !S.ach[id]) { S.ach[id] = today(); fresh.push(id); }
  if (fresh.length) { save(); fresh.forEach((id, i) => setTimeout(() => { toast(ACH.find(a => a[0] === id)[1] + ' ' + t('achNew', { n: t('achs.' + id) })); beep(1046, 0.15); setTimeout(() => beep(1568, 0.2), 150); }, 600 + i * 2400)); }
}
function achGrid() {
  const A = S.ach || {};
  return `<div class="achs">${ACH.map(([id, ic]) => `<div class="ach ${A[id] ? 'on' : ''}"><span>${ic}</span><b>${t('achs.' + id)}</b>${A[id] ? `<small>${fmtDate(A[id])}</small>` : ''}</div>`).join('')}</div>`;
}

// ---------- measurements ----------
const MKEYS = ['waist', 'hip', 'arm', 'thigh'];
function ratioTag(v, ok, mid) { const c = v < ok ? ['rOk', '#6fe39a'] : v < mid ? ['rMid', '#ffd23f'] : ['rHigh', '#ff6242']; return `<span class="pill sm" style="--c:${c[1]}">${t(c[0])}</span>`; }
function measCard() {
  const M = S.meas || [], last = M[M.length - 1] || {}, first = M[0] || {};
  const delta = k => last[k] && first[k] && M.length > 1 ? r1(last[k] - first[k]) : null;
  const ratios = last.waist ? `<div class="ratios">
      <div><span>${t('whtr')}</span><b>${(last.waist / S.p.h).toFixed(2)}</b>${ratioTag(last.waist / S.p.h, 0.5, 0.6)}</div>
      ${last.hip ? `<div><span>${t('whr')}</span><b>${(last.waist / last.hip).toFixed(2)}</b>${ratioTag(last.waist / last.hip, S.p.sex === 'm' ? 0.9 : 0.8, S.p.sex === 'm' ? 1 : 0.85)}</div>` : ''}</div>` : '';
  return `<section class="card"><div class="lbl">${t('measure')}</div><p class="muted small">${t('measHint')}</p>
    <form id="mf" class="mgrid">${MKEYS.map(k => { const d = delta(k); return `<label><span>${t(k)} <small>cm</small></span><input name="${k}" type="number" inputmode="decimal" step="0.5" min="10" max="250" placeholder="${last[k] || ''}">${d != null ? `<em class="${d < 0 ? 'down' : d > 0 ? 'up' : ''}">${d > 0 ? '+' : ''}${d}</em>` : ''}</label>`; }).join('')}
    <button class="btn">${t('saveMeas')}</button></form>${ratios}
    ${M.length ? `<p class="muted small">${fmtDate(last.d)}: ${MKEYS.filter(k => last[k]).map(k => t(k) + ' ' + last[k]).join(' · ')}</p>` : ''}</section>`;
}
function wireMeas(rerender) {
  const f = $('#mf'); if (!f) return;
  f.onsubmit = e => {
    e.preventDefault();
    const fd = new FormData(f), rec = { d: today() };
    let any = false;
    for (const k of MKEYS) { const v = parseFloat(String(fd.get(k)).replace(',', '.')); if (v >= 10 && v <= 250) { rec[k] = v; any = true; } }
    if (!any) return toast(t('invalid'));
    S.meas = (S.meas || []).filter(x => x.d !== rec.d); S.meas.push({ ...(S.meas[S.meas.length - 1] || {}), ...rec }); save(); toast(t('saved')); checkAch(); rerender();
  };
}

// ---------- goal view ----------
function plateSvg() {
  return `<svg viewBox="0 0 120 120" class="plate"><circle cx="60" cy="60" r="56" class="prim"/>
    <path d="M60 60 L60 8 A52 52 0 0 1 60 112 Z" fill="#6fe39a"/><path d="M60 60 L60 112 A52 52 0 0 1 8 60 Z" fill="#ff9a3c"/><path d="M60 60 L8 60 A52 52 0 0 1 60 8 Z" fill="#ffd23f"/></svg>`;
}
function viewGoal() {
  ensureGoal();
  const g = S.goal, cur = curWeight(), dir = goalDir(), gp = goalProgress(), n = nutrition(), tr = trendPerWeek();
  const [lo, hi] = healthyRange(S.p.h), sug = suggestGoal(cur, S.p.h);
  const weeks = n.rate ? Math.ceil(gp.left / n.rate) : 0;
  const good = tr != null && ((dir === 'lose' && tr < 0) || (dir === 'gain' && tr > 0));
  const paceOpts = dir === 'keep' ? '' : `<div class="lbl">${t('pace')}</div><div class="seg row">${PACES[dir].map((r, i) => `<label><input type="radio" name="pace" value="${i}" ${(g.pace ?? 1) === i ? 'checked' : ''}><span>${t('paceN')[i]}<b>${String(r).replace('.', ',')} kg</b></span></label>`).join('')}</div>`;
  const sugText = cur > hi ? t('sugLose', { kg: sug }) : cur < lo ? t('sugGain', { kg: sug }) : t('sugKeep');
  shell(`<h1 class="ttl">${t('goalTitle')}</h1>
  <section class="card goalc">
    <div class="gtop"><div><span class="lbl">${t('now')}</span><b>${cur}</b></div><div class="garrow">→</div><div><span class="lbl">${t('goal')}</span><b class="acc">${g.kg}</b></div></div>
    <div class="gbar"><i style="width:${Math.round(gp.pct * 100)}%"></i></div>
    <p class="gline">${dir === 'keep' ? '🛡️ ' + t('keepMode') : gp.reached ? t('reached') : `<b>${t('kgLeft', { x: gp.left })}</b> · ${Math.round(gp.pct * 100)}%`}</p>
    ${dir !== 'keep' && !gp.reached ? `<p class="muted small">📅 ${t('eta', { d: fmtDate(addDays(today(), weeks * 7)), w: weeks })}</p>` : ''}
    ${dir !== 'keep' ? `<p class="small">${tr == null ? '<span class="muted">' + t('trendWait') + '</span>' : t('trend', { x: (tr > 0 ? '+' : '') + String(tr).replace('.', ',') }) + ' — ' + (good ? t('trendGood') : t('trendBad'))}</p>` : ''}
    <form id="gf" class="gform"><p class="rec">${sugText}</p>
      <label class="glabel"><span>${t('targetW')}</span><input name="kg" type="number" inputmode="decimal" step="0.5" min="35" max="250" value="${g.kg}"></label>
      ${paceOpts}<button class="btn">${t('setGoal')}</button></form>
  </section>
  <section class="card nutri"><div class="lbl">${t('nutrition')}</div>
    <div class="kcalbig"><b>${n.target.toLocaleString()}</b><span>${t('kcal')} / ${t('day').toLowerCase()}</span></div>
    <p class="muted small">${n.dir === 'lose' ? t('kcalLose', { d: n.diff, x: String(n.rate).replace('.', ',') }) : n.dir === 'gain' ? t('kcalGain', { d: n.diff, x: String(n.rate).replace('.', ',') }) : t('kcalKeep')}${n.floored ? ' ' + t('kcalFloor', { x: n.floor }) : ''}</p>
    <div class="ngrid">
      <div><span>🥩 ${t('protein')}</span><b>${n.protein} g</b></div>
      <div><span>💧 ${t('water')}</span><b>${n.waterL} L</b><small>${t('glasses', { n: n.glasses })}</small></div>
      <div><span>👣 ${t('steps')}</span><b>${n.steps.toLocaleString()}</b></div>
      <div><span>⚙️ ${t('bmr')}</span><b>${n.bmr}</b></div>
      <div><span>🔋 ${t('tdee')}</span><b>${n.tdee}</b></div>
    </div>
    <div class="platebox">${plateSvg()}<div><div class="lbl">${t('plate')}</div>
      <p class="pl"><i style="background:#6fe39a"></i>½ ${t('plateV')}</p><p class="pl"><i style="background:#ff9a3c"></i>¼ ${t('plateP')}</p><p class="pl"><i style="background:#ffd23f"></i>¼ ${t('plateC')}</p></div></div>
    <ul class="tips">${t(n.dir === 'gain' ? 'tipsGain' : 'tipsLose').map(x => `<li>${x}</li>`).join('')}</ul>
  </section>
  ${measCard()}
  <section class="card"><div class="lbl">${t('ach')} · ${Object.keys(S.ach || {}).length}/${ACH.length}</div>${achGrid()}</section>`, 'goal');
  $('#gf').onsubmit = e => {
    e.preventDefault();
    const fd = new FormData(e.target), kg = r1(parseFloat(String(fd.get('kg')).replace(',', '.')));
    if (!(kg >= 35 && kg <= 250)) return toast(t('invalid'));
    const changed = kg !== S.goal.kg;
    S.goal = { kg, pace: fd.get('pace') != null ? +fd.get('pace') : (S.goal.pace ?? 1), from: changed ? curWeight() : S.goal.from, set: changed ? today() : S.goal.set };
    save(); toast(t('saved')); viewGoal();
  };
  wireMeas(viewGoal);
}

// ---------- settings (voice, reminder, backup) ----------
const VOICE_LANG = { tr: 'tr', ru: 'ru', ka: 'ka' };
function voiceFor() { try { return speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith(VOICE_LANG[S.lang])); } catch { return null; } }
function say(text) {
  if (!S.set || S.set.voice === false) return;
  try { const v = voiceFor(); if (!v) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = 1.05; speechSynthesis.speak(u); } catch {}
}
try { speechSynthesis.getVoices(); } catch {}
function settingsCard() {
  S.set = S.set || { voice: true, time: '19:00' };
  const hasVoice = !!voiceFor();
  return `<section class="card"><div class="lbl">${t('settings')}</div>
    <label class="toggle"><span>🔊 ${t('voice')}</span><input type="checkbox" id="voice" ${S.set.voice !== false ? 'checked' : ''}><i></i></label>
    ${hasVoice ? '' : `<p class="muted small">${t('voiceNA')}</p>`}
    <div class="lbl" style="margin-top:14px">⏰ ${t('remind')}</div><p class="muted small">${t('remindD')}</p>
    <div class="wform"><input type="time" id="rtime" value="${S.set.time || '19:00'}"><a class="btn" id="cal" target="_blank" rel="noopener">${t('addCal')}</a></div>
    <div class="lbl" style="margin-top:14px">💾 ${t('backup')}</div><p class="muted small">${t('backupD')}</p>
    <div class="two"><button class="btn ghost" id="bk">⬇ ${t('backup')}</button><label class="btn ghost">⬆ ${t('restore')}<input type="file" id="rs" accept="application/json,.json" hidden></label></div>
  </section>`;
}
function calLink() {
  const [hh, mm] = (S.set.time || '19:00').split(':').map(Number);
  const d = addDays(today(), 1).replace(/-/g, '');
  const p2 = x => String(x).padStart(2, '0');
  const end = new Date(2000, 0, 1, hh, mm + 30);
  const dates = `${d}T${p2(hh)}${p2(mm)}00/${d}T${p2(end.getHours())}${p2(end.getMinutes())}00`;
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const app_ = location.href.split('#')[0];
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(t('calText')) + '&dates=' + dates + '&ctz=' + encodeURIComponent(tz) + '&recur=' + encodeURIComponent('RRULE:FREQ=DAILY;COUNT=60') + '&details=' + encodeURIComponent(app_);
}
function wireSettings() {
  const v = $('#voice'); if (!v) return;
  v.onchange = () => { S.set.voice = v.checked; save(); if (v.checked) say(t('start')); };
  const rt = $('#rtime'), cal = $('#cal');
  const upd = () => { S.set.time = rt.value || '19:00'; save(); cal.href = calLink(); };
  rt.onchange = upd; upd();
  $('#bk').onclick = () => {
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'forma30-' + today() + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };
  $('#rs').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(txt => { const d = JSON.parse(txt); if (!d || !d.p || !Array.isArray(d.wlog)) throw 0; S = d; save(); toast(t('restoreOk')); location.hash = ''; render(); }).catch(() => toast(t('restoreBad')));
  };
}
