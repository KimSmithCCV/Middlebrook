/*
  GOOGLE ADS LANDING PAGE (/request-more-information and /request-more-information-thanks), December 30, 2026
  - Every "Request info" and "Ask about" button scrolls to the form; "Ask about" also checks that home.
  - The Privacy Policy and Cookie Policy links (footer and cookie notice) open in a pop-up, so nobody leaves the page.
*/
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('lp-form');
  const go = () => form && form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  document.querySelectorAll('[data-lp-form]').forEach((b) => b.addEventListener('click', go));
  document.querySelectorAll('.lp-ask').forEach((b) => b.addEventListener('click', () => {
    const box = form && form.querySelector(`input[name="interest"][value="${b.dataset.interest}"]`);
    if (box) box.checked = true;
    go();
  }));

  const dialog = document.querySelector('.lp-policy');
  if (!dialog) return;
  const inner = dialog.querySelector('.lp-policy-inner');
  const openPolicy = (href) => {
    inner.innerHTML = '<p>Loading…</p>';
    dialog.showModal();
    fetch(href).then((r) => r.text()).then((html) => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const title = doc.querySelector('h1');
      const body = doc.querySelector('.cookie-policy-body');
      if (!body) throw new Error('missing');
      body.querySelectorAll('a').forEach((a) => {
        if (/^mailto:/.test(a.getAttribute('href') || '')) return;
        a.replaceWith(...a.childNodes);
      });
      inner.innerHTML = `<h2 class="serif">${title ? title.textContent : ''}</h2>`;
      inner.appendChild(body);
    }).catch(() => { inner.innerHTML = '<p>Sorry, this did not load. Please try again.</p>'; });
  };
  document.addEventListener('click', (event) => {
    const t = event.target.closest('[data-lp-policy], a[href$="privacy-policy.html"], a[href$="cookie-policy.html"]');
    if (!t) return;
    event.preventDefault();
    openPolicy(t.dataset.lpPolicy || t.getAttribute('href'));
  });
  dialog.querySelector('.lp-policy-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
});
