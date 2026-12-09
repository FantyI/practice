(()=>{const $=selector=>document.querySelector(selector);

const planLabels = {start: 'Старт', business: 'Бизнес', custom: 'Индивидуальный'};
const plan = new URLSearchParams(location.search).get('plan');
const planInfo = $('#plan-info');
if (planInfo && Object.hasOwn(planLabels, plan)) {
  planInfo.textContent = 'Выбран тариф «' + planLabels[plan] + '»';
  planInfo.hidden = false;
}

$('#f').addEventListener('submit',e=>{e.preventDefault();const v=$('#c').value.trim(),er=$('#er'),ok=/^\S+@\S+\.\S+$/.test(v)||v.replace(/\D/g,'').length>=10;
if(!$('#n').value.trim()){er.textContent='Напишите, как к вам обращаться.';$('#n').focus();return}
if(!ok){er.textContent='Введите e-mail целиком или телефон с кодом, например +7 900 000-00-00.';$('#c').focus();return}
if(!$('#ok').checked){er.textContent='Подтвердите, что ознакомились с политикой.';$('#ok').focus();return}

  er.textContent = '';
  e.currentTarget.reset();
  e.currentTarget.hidden = true;
  $('#done').hidden = false;
  $('#done').focus();
});
$('#again').addEventListener('click', () => {
  $('#done').hidden = true;
  $('#f').hidden = false;
  $('#n').focus();
});

})();
