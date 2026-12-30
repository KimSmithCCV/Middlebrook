/* Photo session request pop-up (private-photography.html, client, December 22, 2026).
   Replaces the Google Form ("Photography Request Form") with the same questions, laid out like The Merc booking pop-up.
   script.js opens the dialog from any link with data-dialog-open="ph-book-dialog" and closes it from [data-dialog-close].
   This file stops those links from jumping the page and sends the form to the events inbox through FormSubmit,
   like merc-booking.js. Jayne reads Events@MiddlebrookFarm.com. */
document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.getElementById('ph-book-dialog');
  if (!dialog) return;
  const INBOX = 'Events@MiddlebrookFarm.com';
  const form = dialog.querySelector('.ph-bk-form');
  const head = dialog.querySelector('.ri-head');
  const thanks = dialog.querySelector('.ri-thanks');
  const error = dialog.querySelector('.ri-error');

  document.querySelectorAll('a[data-dialog-open="ph-book-dialog"]').forEach((link) => {
    link.addEventListener('click', (event) => event.preventDefault());
  });
  if (location.hash === '#request-a-session') dialog.showModal();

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
        _subject: `Photo Session Request: ${name}, ${date}`,
        _template: 'table',
        Name: name,
        email: data.get('email'),
        Phone: data.get('phone'),
        Photographer: data.get('photographer'),
        'Type of session': data.get('type'),
        'Party size': data.get('party'),
        'Session date': date,
        Time: `Arrive ${time(data.get('start'))}, leave ${time(data.get('end'))}`,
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
