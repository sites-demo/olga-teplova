(() => {
  const form = document.querySelector('.booking');
  if (!form) return;

  const student = form.querySelector('#student');
  const goal = form.querySelector('#english-goal');
  const time = form.querySelector('#lesson-time');
  const callback = form.querySelector('#callback');
  const help = form.querySelector('#booking-help');
  const basicHelp = help.textContent;
  const draft = form.querySelector('.draft');
  const copy = form.querySelector('.copy');

  function update() {
    let text = 'Ольга, здравствуйте! Хочу ' + student.value + ' на бесплатный пробный урок английского.';
    if (goal.value) text += ' Цель занятий — ' + goal.value.toLowerCase() + '.';
    if (time.value) text += ' Удобнее ' + time.value.toLowerCase() + '.';
    text += callback.checked ? ' Перезвоните мне, пожалуйста.' : ' Когда у вас есть свободное время?';
    draft.textContent = text;
    help.textContent = callback.checked
      ? 'Добавьте номер телефона к готовому сообщению в Telegram и нажмите «Отправить».'
      : basicHelp;
    copy.textContent = 'Скопировать текст';
  }

  form.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  copy.hidden = !navigator.clipboard || !navigator.clipboard.writeText;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draft.textContent);
      copy.textContent = 'Текст скопирован';
    } catch {
      copy.textContent = 'Выделите текст выше и скопируйте вручную';
    }
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    update();
    // Only preset choices enter this link. The visitor adds their phone in the chat.
    window.open(form.action + '?text=' + encodeURIComponent(draft.textContent), '_blank', 'noopener,noreferrer');
    if (typeof window.ym === 'function') {
      window.ym(114763205, 'reachGoal', 'booking_telegram_open');
    }
    form.querySelector('summary').textContent = 'Если текст не появился, скопируйте его здесь';
  });
  update();
  form.hidden = false;
})();
