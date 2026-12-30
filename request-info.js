/*
  REQUEST INFO POP-UP
  Every "Request Info" button on the site opens this form in a pop-up instead of jumping to the home page:
  the menu button, the Request Info sections, and any link to "#request-info" or "index.html#request-info".
  Load it on every page, before script.js.

  Where submissions go:
  - Inboxes set by the client, October 28, 2026 (see below).
  - Submit sends the request straight from the page through Web3Forms (web3forms.com, free plan) with
    window.mbSendForm below. FormSubmit was used until December 30, 2026, when its domain (formsubmit.co)
    stopped existing. Each inbox needs its own Web3Forms access key in MIDDLEBROOK_FORM_KEYS:
    get one at web3forms.com by entering that inbox's address; the key is emailed to that inbox.
    The same keys serve the booking forms (fg-booking.js, merc-booking.js, photo-booking.js).
  - The visitor never leaves the page or sees their email app. If sending fails, the form says so and
    gives the Info@MiddlebrookFarm.com address (the office phone was taken off the site, client, December 30, 2026).
  - To use a different service later, change window.mbSendForm only.

  To change the choices, edit INTERESTS (homes) and COMMERCIAL. Private rentals were taken out of this form (client, December 30, 2026). A visitor picks at least one.
  Each request goes to the inbox for what was picked: homes to INBOX (Kalen)
  and commercial to COMMERCIAL_INBOX (Tim, like the commercial pages). A request with picks from more than one group goes to each of those inboxes.
*/

// Web3Forms access key for each inbox (paste each key between the quotes)
window.MIDDLEBROOK_FORM_KEYS = {
  'Kalen@PeoplesCompany.com': '',
  'Tim@DiligentDevelopment.com': '',
  'Events@MiddlebrookFarm.com': ''
};

// Sends one form to one inbox. Field names become the rows of the email; "email" becomes the reply-to address.
window.mbSendForm = (inbox, fields) => {
  const key = window.MIDDLEBROOK_FORM_KEYS[inbox];
  if (!key) {
    const err = new Error(`No Web3Forms key yet for ${inbox}`);
    err.notSetUp = true;
    return Promise.reject(err);
  }
  const { _subject, ...rows } = fields;
  return fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: key, subject: _subject, from_name: 'Middlebrook website', ...rows })
  })
    .then((response) => response.json())
    .then((result) => {
      if (!result.success) throw new Error(result.message || 'Not sent');
      return result;
    });
};

window.MIDDLEBROOK_REQUEST_INFO = {
  INBOX: 'Kalen@PeoplesCompany.com',
  COMMERCIAL_INBOX: 'Tim@DiligentDevelopment.com',
  INTERESTS: ['Townhomes', 'Villas', 'Cottages', 'Homes for sale', 'Lots and custom builds', 'LiveWork Townhomes', 'Rental loft apartments', 'Renting a house', 'Not sure yet'],
  COMMERCIAL: ['Town Center storefronts', 'Market Hall', 'Middlebrook West Commercial', 'Land to build on']
};

/*
  The same form can also sit right on a page (the FAQ page, December 28, 2026): add
  <div class="ri-inline" data-request-info-inline data-title="..." data-lede="..."></div>
  and the form fills it. It sends to the same inboxes as the pop-up.
*/
document.addEventListener('DOMContentLoaded', () => {
  const settings = window.MIDDLEBROOK_REQUEST_INFO;

  // The form markup, shared by the pop-up and any form placed on a page
  const formHTML = (titleId, title, lede, doneLabel) => `
        <div class="ri-head">
          <img src="images/brand/sprigs/sprig-12.svg" alt="" class="ri-sprig" aria-hidden="true">
          <h2 class="serif ri-title" id="${titleId}">${title}</h2>
          <p class="ri-lede">${lede}</p>
        </div>
        <form class="ri-form" novalidate>
          <div class="ri-row">
            <label class="ri-field"><span class="label">First name</span><input name="first_name" type="text" autocomplete="given-name" required></label>
            <label class="ri-field"><span class="label">Last name</span><input name="last_name" type="text" autocomplete="family-name" required></label>
            <label class="ri-field"><span class="label">Email</span><input name="email" type="email" autocomplete="email" required></label>
            <label class="ri-field"><span class="label">Phone <em>Optional</em></span><input name="phone" type="tel" autocomplete="tel"></label>
            <label class="ri-field"><span class="label">Zip code</span><input name="zip" type="text" inputmode="numeric" autocomplete="postal-code" pattern="[0-9]{5}" maxlength="5" required></label>
          </div>
          <fieldset class="ri-interests">
            <legend class="label">Homes <em>Choose any</em></legend>
            ${settings.INTERESTS.map((item) => `<label><input type="checkbox" name="interest" value="${item}"><span>${item}</span></label>`).join('')}
          </fieldset>
          <fieldset class="ri-interests ri-interests--rentals">
            <legend class="label">Commercial <em>Choose any</em></legend>
            ${settings.COMMERCIAL.map((item) => `<label><input type="checkbox" name="commercial" value="${item}"><span>${item}</span></label>`).join('')}
          </fieldset>
          <label class="ri-field ri-field--wide"><span class="label">Comments / Other <em>Optional</em></span><textarea name="comments" rows="3" placeholder="Timing, questions, or anything else we should know"></textarea></label>
          <p class="ri-error" role="alert" hidden></p>
          <div class="ri-send">
            <button type="submit" class="btn-dark">Send my request</button>
            <p class="ri-note">Someone from Middlebrook will be in touch.</p>
          </div>
        </form>
        <div class="ri-thanks" hidden>
          <img src="images/brand/sprigs/sprig-12.svg" alt="" class="ri-sprig" aria-hidden="true">
          <p class="serif ri-title">Thank you</p>
          <p class="ri-lede" data-ri-thanks-text></p>
          <button type="button" class="btn-dark" data-ri-done>${doneLabel}</button>
        </div>`;

  // Checks and sends one copy of the form. onDone runs after a successful send.
  const wire = (body, onDone) => {
    const form = body.querySelector('.ri-form');
    const error = body.querySelector('.ri-error');
    const thanks = body.querySelector('.ri-thanks');
    const head = body.querySelector('.ri-head');
    const api = {
      reset() { form.hidden = false; head.hidden = false; thanks.hidden = true; error.hidden = true; },
      thanksShown: () => !thanks.hidden,
      form
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const interests = data.getAll('interest');
      const commercial = data.getAll('commercial');
      const firstBad = form.querySelector('input:invalid, textarea:invalid');
      if (firstBad || !(interests.length + commercial.length)) {
        error.textContent = firstBad
          ? 'Please add your first and last name, email, and a 5-digit zip code.'
          : 'Please choose at least one home or commercial option.';
        error.hidden = false;
        (firstBad || form.querySelector('[name="interest"]')).focus();
        return;
      }
      error.hidden = true;

      const name = `${data.get('first_name')} ${data.get('last_name')}`.trim();
      const done = (text) => {
        body.querySelector('[data-ri-thanks-text]').textContent = text;
        form.hidden = true;
        head.hidden = true;
        thanks.hidden = false;
        if (onDone) onDone();
      };

      // Each group's inbox gets the request; a mixed request goes to all of them (client, October 28, 2026)
      const groups = [
        interests.length && settings.INBOX,
        commercial.length && settings.COMMERCIAL_INBOX
      ].filter(Boolean);
      const subject = `Request More Information: ${name}`;
      const failed = (err) => {
        error.textContent = err && err.notSetUp
          ? 'This form is still being set up. For now, please email Info@MiddlebrookFarm.com.'
          : 'Sorry, your request did not go through. Please try again in a moment, or email Info@MiddlebrookFarm.com.';
        error.hidden = false;
      };

      // Sent straight from the page by Web3Forms, once to each group's inbox
      const button = form.querySelector('[type="submit"]');
      button.disabled = true;
      Promise.all(groups.map((inbox) => window.mbSendForm(inbox, {
          _subject: subject,
          Name: name,
          email: data.get('email'),
          Phone: data.get('phone') || 'not given',
          'Zip code': data.get('zip'),
          Homes: interests.join(', ') || 'none',
          Commercial: commercial.join(', ') || 'none',
          Comments: data.get('comments') || 'none',
          'Sent from': document.title
        })))
        .then(() => {
          done('We received your request, and someone from Middlebrook will be in touch soon.');
        })
        .catch(failed)
        .finally(() => { button.disabled = false; });
    });
    return api;
  };

  // The pop-up
  const dialog = document.createElement('dialog');
  dialog.className = 'ri-dialog';
  dialog.setAttribute('aria-labelledby', 'ri-title');
  dialog.innerHTML = `
    <button class="profile-dialog-close ri-close" type="button" aria-label="Close">
      <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1l12 12M13 1L1 13"/></svg>
    </button>
    <div class="ri-grid">
      <figure class="ri-photo">
        <img src="images/middlebrook-front-porch-neighbors.webp" width="1000" height="1500" alt="Two neighbors talking on the front porch of a white farmhouse at Middlebrook" decoding="async">
        <figcaption class="ri-photo-caption"><span class="season-stamp">Cumming, Iowa</span></figcaption>
      </figure>
      <div class="ri-body">${formHTML('ri-title', 'Find your place at Middlebrook', 'Tell us a little about what you are looking for, from a new home to a place for your business, or something else, and we will follow up.', 'Close')}
      </div>
    </div>`;
  document.body.appendChild(dialog);

  // The thank-you screen swaps the porch photo for string lights at dusk (client, October 28, 2026)
  const photo = dialog.querySelector('.ri-photo img');
  const photos = {
    form: { src: photo.getAttribute('src'), alt: photo.alt },
    thanks: { src: 'images/middlebrook-string-lights-vertical.webp', alt: 'String lights glowing at dusk on The Farm' }
  };
  const showPhoto = (which) => { photo.src = photos[which].src; photo.alt = photos[which].alt; };
  const popup = wire(dialog.querySelector('.ri-body'), () => showPhoto('thanks'));
  const reset = () => { popup.reset(); showPhoto('form'); };
  dialog.querySelector('.ri-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-ri-done]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (popup.thanksShown()) {
      popup.form.reset();
      reset();
    }
  });

  // Open from any Request Info button or link
  const opener = 'a[href="#request-info"], a[href="index.html#request-info"], .request-info-cta, .nav-cta';
  document.querySelectorAll(opener).forEach((link) => link.setAttribute('data-request-info', ''));
  document.addEventListener('click', (event) => {
    const link = event.target.closest('[data-request-info]');
    if (!link || dialog.open) {
      return;
    }
    event.preventDefault();
    reset();
    dialog.showModal();
  });

  // Opens on its own for links from the old site's /request-more-information page (see _redirects)
  if (new URLSearchParams(location.search).has('request-info')) {
    reset();
    dialog.showModal();
  }

  // Forms placed on a page
  document.querySelectorAll('[data-request-info-inline]').forEach((box, i) => {
    box.classList.add('ri-body');
    box.innerHTML = formHTML(`ri-inline-title-${i}`, box.dataset.title || 'Find your place at Middlebrook', box.dataset.lede || 'Tell us a little about what you are looking for, and we will follow up.', 'Send another');
    const inline = wire(box);
    box.querySelector('[data-ri-done]').addEventListener('click', () => { inline.form.reset(); inline.reset(); });
  });
});
