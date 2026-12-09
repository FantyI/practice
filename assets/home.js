(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fmt=n=>Math.round(n).toLocaleString('ru-RU')+'\u00a0₽';
const mb=$('#mb'),nav=$('#nav');
mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
nav.onclick=e=>{if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded',false)}};
/* лента платежей */
const feed=$('#feed'),tot=$('#tot'),amts=[1290,3490,890,12900,2450,560,7800,4200];let sum=1284500,id=4821;
const add=()=>{id++;const a=amts[Math.random()*amts.length|0];sum+=a;const sbp=Math.random()<.4,li=document.createElement('li');
li.innerHTML='<span><b>Заказ №'+id+'</b><small>'+(sbp?'СБП':'Карта •• '+(1000+(Math.random()*8999|0)))+'</small></span><span class="am">'+fmt(a)+'<i>Оплачено</i></span>';
feed.prepend(li);while(feed.children.length>2)feed.lastChild.remove();tot.textContent=fmt(sum)};
for(let i=0;i<2;i++)add();if(!rm)setInterval(add,2200);
/* вкладки */
const S=[
['Эквайринг на сайте','Принимайте карты Visa, Mastercard и МИР на странице оплаты или во встроенной форме.',['Плагины для популярных CMS','Своя форма через API','Подтверждение за 1–2 секунды']],
['СБП и QR-коды','Оплата по QR без ввода данных карты. Комиссия ниже, а деньги приходят быстрее.',['QR для сайта и для кассы','Оплата в приложении банка','Возврат в один клик']],
['Платёжные ссылки','Отправьте ссылку в мессенджере, и клиент оплатит в два касания. Сайт не нужен.',['Создание ссылки за 10 секунд','Оплата картой или СБП','Статус виден в кабинете']],
['Подписки','Автосписания по расписанию, повтор при неудаче и напоминания клиенту о платеже.',['Недельные и месячные тарифы','Умные повторные попытки','Отмена в личном кабинете']],
['Чеки по 54-ФЗ','Электронный чек формируется и отправляется покупателю автоматически.',['Передача в ОФД','Чек на e-mail или в мессенджер','Отчёты для бухгалтера']],
['Выплаты и сплит','Делите один платёж между платформой и продавцами, выплачивайте самозанятым.',['Автоматический расчёт долей','Выплаты на карты и счета','Единый отчёт по комиссиям']]];
const visuals=["<figure class=\"visual\"><img src=\"assets/checkout.webp\" alt=\"Ноутбук с формой карточной оплаты\" loading=\"lazy\" decoding=\"async\"></figure>", "<figure class=\"visual\"><img src=\"assets/coffee.webp\" alt=\"Покупатель сканирует QR-код на стойке кофейни\" loading=\"lazy\" decoding=\"async\"></figure>", "<figure class=\"visual\"><img src=\"assets/messenger.webp\" alt=\"Платёжная ссылка в чате на экране смартфона\" loading=\"lazy\" decoding=\"async\"></figure>", "<figure class=\"visual\"><img src=\"assets/calendar.webp\" alt=\"Календарь с цветными отметками регулярных оплат\" loading=\"lazy\" decoding=\"async\"></figure>", "<figure class=\"visual\"><img src=\"assets/receipt.webp\" alt=\"Электронный чек на смартфоне рядом с бумажными чеками\" loading=\"lazy\" decoding=\"async\"></figure>", "<div class=\"visual split-visual\" role=\"img\" aria-label=\"Из одного платежа 65 процентов получает продавец, 25 процентов получает партнёр и 10 процентов получает платформа\"><div class=\"split-node split-root\">Один платёж</div><div class=\"split-lines\" aria-hidden=\"true\"></div><div class=\"split-branches\"><div class=\"split-node\">Продавец · 65%</div><div class=\"split-node\">Партнёр · 25%</div><div class=\"split-node\">Платформа · 10%</div></div></div>"];
const slugs=["cards", "sbp", "links", "subscriptions", "receipts", "split"];
const tl=$("#tl"), tp=$("#tp");

const tabs = [];
function show(index, focus = false) {
  const solution = S[index];
  for (const [position, button] of tabs.entries()) {
    button.setAttribute('aria-selected', position === index);
    button.tabIndex = position === index ? 0 : -1;
  }
  tp.className = 'tp';
  tp.setAttribute('aria-labelledby', tabs[index].id);
  tp.innerHTML = '<div><h3>' + solution[0] + '</h3><p>' + solution[1] + '</p><ul>' +
    solution[2].map(item => '<li>' + item + '</li>').join('') +
    '</ul><a class="text-link" href="solutions.html#' + slugs[index] + '">Подробнее о решении</a></div>' + visuals[index];
  if (focus) tabs[index].focus();
}
S.forEach((solution, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('role', 'tab');
  button.setAttribute('aria-controls', tp.id);
  button.id = 'tab-' + slugs[index];
  button.textContent = solution[0];
  button.addEventListener('click', () => show(index));
  button.addEventListener('keydown', event => {
    const destinations = {
      ArrowLeft: (index + S.length - 1) % S.length,
      ArrowUp: (index + S.length - 1) % S.length,
      ArrowRight: (index + 1) % S.length,
      ArrowDown: (index + 1) % S.length,
      Home: 0,
      End: S.length - 1
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    show(destinations[event.key], true);
  });
  tabs.push(button);
  tl.append(button);
});
show(0);

/* калькулятор */
const t=$('#t'),sh=$('#s');
const calc=()=>{const T=+t.value,p=+sh.value/100,fee=T*((1-p)*.024+p*.007);$('#tv').textContent=fmt(T);$('#sv').textContent=Math.round(p*100)+'%';$('#net').textContent=fmt(T-fee);$('#fee').textContent=fmt(fee);$('#rt').textContent=(fee/T*100).toFixed(2).replace('.',',')+'%'};
t.oninput=sh.oninput=calc;calc();
})();
