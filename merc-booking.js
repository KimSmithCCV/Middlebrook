/* Merc private event booking pop-up (mercantile-private-rental.html, client, December 21, 2026).
   script.js opens the dialog from any link with data-dialog-open="mc-book-dialog" and closes it from [data-dialog-close].
   This file stops those links from jumping the page and sends the form to the events inbox through FormSubmit,
   like request-info.js. The events team reads Events@MiddlebrookFarm.com. */
document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.getElementById('mc-book-dialog');
  if (!dialog) return;
  const INBOX = 'Events@MiddlebrookFarm.com';
  const form = dialog.querySelector('.mc-bk-form');
  const head = dialog.querySelector('.ri-head');
  const thanks = dialog.querySelector('.ri-thanks');
  const error = dialog.querySelector('.ri-error');

  document.querySelectorAll('a[data-dialog-open="mc-book-dialog"]').forEach((link) => {
    link.addEventListener('click', (event) => event.preventDefault());
  });
  if (location.hash === '#book-your-event') dialog.showModal();

  dialog.addEventListener('close', () => {
    if (!thanks.hidden) {
      form.reset();
      form.hidden = false;
      head.hidden = false;
      thanks.hidden = true;
    }
    error.hidden = true;
  });

  const time = (value) => {
    if (!value) return '';
    const [h, m] = value.split(':').map(Number);
    return `${(h % 12) || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const bad = form.querySelector('input:invalid');
    if (bad) {
      error.textContent = window.mbFormProblems ? window.mbFormProblems(form) : 'Please fill in every required field.';
      error.hidden = false;
      bad.focus();
      return;
    }
    error.hidden = true;
    const data = new FormData(form);
    const name = `${data.get('first_name')} ${data.get('last_name')}`.trim();
    const date = new Date(`${data.get('date')}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    fetch(`https://formsubmit.co/ajax/${encodeURIComponent(INBOX)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: `Merc Private Event Request: ${name}, ${date}`,
        _template: 'table',
        Name: name,
        email: data.get('email'),
        Phone: data.get('phone'),
        'Event date': date,
        Time: `${time(data.get('start'))} to ${time(data.get('end'))}`,
        Guests: data.get('guests'),
        'Type of event': data.get('type'),
        Comments: data.get('comments') || 'none',
        'Sent from': document.title
      })
    })
      .then((response) => response.json())
      .then((result) => {
        if (String(result.success) !== 'true') throw new Error(result.message);
        form.hidden = true;
        head.hidden = true;
        thanks.hidden = false;
      })
      .catch((err) => {
        error.textContent = /activat/i.test(err && err.message)
          ? `This form is waiting on a one-time activation. Check ${INBOX} for an email from FormSubmit and click Activate Form, then send again.`
          : 'Sorry, your request did not go through. Please try again in a moment, or email Events@MiddlebrookFarm.com.';
        error.hidden = false;
      })
      .finally(() => { button.disabled = false; });
  });
});
