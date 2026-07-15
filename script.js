const form = document.querySelector('#request-form');
const fields = ['requester', 'song', 'artist'];
const picker = document.querySelector('#request-picker');
const requestCard = document.querySelector('#request-card');
let requestMode = '';

function smsUrl(body) {
  const isiOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const separator = isiOS ? '&' : '?';
  return `sms:+17374446939${separator}body=${encodeURIComponent(body)}`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  let valid = true;

  fields.forEach((id) => {
    const input = document.getElementById(id);
    const error = document.getElementById(`${id}-error`);
    if (!input.value.trim()) {
      valid = false;
      input.classList.add('invalid');
      input.setAttribute('aria-invalid', 'true');
      error.textContent = 'Please complete this field.';
    } else {
      input.classList.remove('invalid');
      input.removeAttribute('aria-invalid');
      error.textContent = '';
    }
  });

  if (!valid) {
    document.querySelector('.invalid').focus();
    return;
  }

  const name = document.getElementById('requester').value.trim();
  const song = document.getElementById('song').value.trim();
  const artist = document.getElementById('artist').value.trim();
  const message = requestMode === 'karaoke'
    ? `🎤 STARZZ KARAOKE REQUEST\n\nSinger: ${name}\nSong: ${song}\nArtist: ${artist}\n\nSent from the Starzz request page.`
    : `🎵 STARZZ SONG REQUEST\n\nName: ${name}\nSong: ${song}\nArtist: ${artist}\n\nSent from the Starzz request page.`;
  document.getElementById('status').textContent = 'Opening your Messages app…';
  window.location.href = smsUrl(message);
});

document.querySelectorAll('[data-mode]').forEach((button) => {
  button.addEventListener('click', () => {
    requestMode = button.dataset.mode;
    const isKaraoke = requestMode === 'karaoke';
    document.getElementById('form-step').textContent = isKaraoke ? '02 / Karaoke request' : '02 / Song request';
    document.getElementById('request-heading').textContent = isKaraoke ? 'Take the mic' : 'Drop your track';
    document.getElementById('name-label').textContent = isKaraoke ? 'Singer’s name' : 'Your name';
    document.getElementById('requester').placeholder = isKaraoke ? 'Who will be singing?' : 'Who’s making the request?';
    document.getElementById('submit-label').textContent = isKaraoke ? 'Send karaoke request' : 'Send song request';
    picker.hidden = true;
    requestCard.hidden = false;
    requestCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.getElementById('request-heading').focus();
  });
});

document.getElementById('change-request').addEventListener('click', () => {
  requestMode = '';
  form.reset();
  fields.forEach((id) => {
    const input = document.getElementById(id);
    input.classList.remove('invalid');
    input.removeAttribute('aria-invalid');
    document.getElementById(`${id}-error`).textContent = '';
  });
  document.getElementById('status').textContent = '';
  requestCard.hidden = true;
  picker.hidden = false;
  picker.scrollIntoView({ behavior: 'smooth', block: 'center' });
  document.querySelector('[data-mode="song"]').focus();
});

fields.forEach((id) => {
  document.getElementById(id).addEventListener('input', (event) => {
    if (event.target.value.trim()) {
      event.target.classList.remove('invalid');
      event.target.removeAttribute('aria-invalid');
      document.getElementById(`${id}-error`).textContent = '';
    }
  });
});

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const value = button.dataset.copy;
    const status = document.getElementById('copy-status');
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = `${button.dataset.service} number copied: ${value}`;
    } catch {
      status.textContent = `${button.dataset.service}: ${value}`;
    }
  });
});
