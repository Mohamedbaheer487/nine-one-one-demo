/* The floor: the showroom's own car photos on a dark stage. Turn the headlights on: the photo dims and light falls from the car's real lamps. */
window.FEATURE = (() => {
 // lamps: [x%, y%, size%]
 const K = {
  g: [['Mercedes G-Class', 'مرسيدس G-Class'], 'g1.jpg', ['Off-road SUV', 'دفع رباعي'], ['Black', 'أسود'], [[24.8, 54.7, 7], [70, 54.3, 7]]],
  velar: [['Range Rover Velar', 'رينج روفر فيلار'], 'g2.jpg', ['SUV', 'دفع رباعي'], ['White', 'أبيض'], [[13, 48.5, 5], [53.5, 51.7, 6]]],
  cle: [['Mercedes CLE', 'مرسيدس CLE'], 'g4.jpg', ['Coupé', 'كوبيه'], ['Black', 'أسود'], [[53.5, 55.4, 6]]],
  b4: [['BMW 4 Series', 'بي إم دبليو الفئة الرابعة'], 'g5.jpg', ['Coupé', 'كوبيه'], ['Grey', 'رمادي'], [[8.2, 54.5, 5], [39, 59, 6]]],
  kod: [['Skoda Kodiaq', 'سكودا كودياك'], 'g7.jpg', ['Family SUV', 'عائلية'], ['White', 'أبيض'], [[6.5, 40, 4], [33.5, 44, 6]]],
  gla: [['Mercedes GLA', 'مرسيدس GLA'], 'g9.jpg', ['Compact SUV', 'مدمجة'], ['Blue', 'أزرق'], [[15, 60, 4], [34.5, 65.5, 5]]]
 };
 const keys = Object.keys(K);
 return KIT.feat({
  st: { car: 'g', on: false, drive: 'view' },
  head: [['The floor', 'المعرض'], ['Turn the lights on. <em>Meet the car.</em>', 'أضئ الأنوار <em>وتعرّف على السيارة.</em>'], ['These are real cars photographed in our showroom. Pick one, switch it on, book your viewing.', 'سيارات حقيقية صُورت داخل معرضنا. اختر سيارة وأضئها واحجز معاينتك.']],
  html: k => `<div class="nn-s k-st" id="nnS"><img id="nnI" alt=""><div class="nn-d"></div><div class="nn-l" id="nnL"></div>
    <button type="button" class="nn-a p" id="nnP" aria-label="Previous">‹</button><button type="button" class="nn-a n" id="nnN" aria-label="Next">›</button>
    <button type="button" class="nn-sw" id="nnB" aria-pressed="false"><i></i><span></span></button><div class="nn-c"><b id="nnT"></b><span id="nnM"></span></div></div>
   <div class="nn-th">${k.thumbs('car', Object.entries(K).map(([a, b]) => [a, b[0], b[1]]))}</div>
   <div class="k-card nn-f"><div>${k.lab(['I would like to', 'أود'])}${k.seg('drive', [['view', ['See it', 'معاينتها']], ['trade', ['Swap my car for it', 'استبدال سيارتي بها']], ['find', ['Find one like it', 'إيجاد مثلها']]])}<label id="nnO" hidden><span>${k.tx(['Your car: model, year, km', 'سيارتك: الموديل والسنة والكيلومترات'])}</span><input id="nnC"></label></div>${k.form({ times: ['14:30', '16:00', '17:30', '19:00', '20:30'], btn: ['Book this car', 'احجز هذه السيارة'] })}</div>`,
  draw: (k, key) => {
   const c = K[k.st.car]; if (!key || key === 'car') { const S = k.$('#nnS'); S.classList.remove('go'); void S.offsetWidth; S.classList.add('go'); k.$('#nnI').src = 'media/' + c[1]; k.$('#nnT').textContent = k.tx(c[0]); k.$('#nnM').textContent = k.tx(c[2]) + ' · ' + k.tx(c[3]); k.$('#nnL').innerHTML = c[4].map(l => `<i style="left:${l[0]}%;top:${l[1]}%;width:${l[2]}%"></i>`).join(''); }
   k.$('#nnS').classList.toggle('lit', k.st.on); k.$('#nnB').setAttribute('aria-pressed', k.st.on); k.$('#nnB span').textContent = k.tx(k.st.on ? ['Lights off', 'أطفئ الأنوار'] : ['Lights on', 'أضئ الأنوار']); k.$('#nnO').hidden = k.st.drive !== 'trade';
  },
  bind: k => { const go = d => { k.st.car = keys[(keys.indexOf(k.st.car) + d + keys.length) % keys.length]; k.mark('car'); k.draw('car'); }; k.$('#nnP').onclick = () => go(-1); k.$('#nnN').onclick = () => go(1); k.$('#nnB').onclick = () => { k.st.on = !k.st.on; k.draw('on'); }; },
  rec: k => ({ services: [k.st.drive], car: K[k.st.car][0][0], old: k.$('#nnC').value.trim(), pay: k.st.drive === 'trade' ? 't' : '' }),
  msg: k => k.tx([`Viewing: ${K[k.st.car][0][0]}${k.$('#nnC').value ? '. Trade-in: ' + k.$('#nnC').value : ''}`, `معاينة: ${K[k.st.car][0][1]}${k.$('#nnC').value ? '. للاستبدال: ' + k.$('#nnC').value : ''}`])
 });
})();
