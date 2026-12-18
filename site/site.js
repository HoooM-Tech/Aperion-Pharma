const menu = document.querySelector('header button');
function toggle(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true');
document.querySelector('nav').onclick = () => toggle(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggle(false);
    menu.focus();
  }
});
const form = document.querySelector('form');
if (form) {
  const select = form.querySelector('select');
  const role = new URLSearchParams(location.search).get('role');
  if (role && [...select.options].some(option => option.value === role)) select.value = role;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const subject = select.value === 'Other' ? 'Supply or other enquiry' : 'Advisory enquiry - ' + select.value;
    const body = Array.from(new FormData(form), ([key, value]) => key + ': ' + value.trim()).join('\n\n');
    form.querySelector('[role=status]').textContent = 'If your email app didn’t open, send your details to info@aperionpharma.com. This form does not send automatically.';
    location.href = 'mailto:info@aperionpharma.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
  form.querySelector('button').disabled = false;
}
