/* PERSONALIZA LOS DATOS DEL EVENTO AQUÍ. WhatsApp va en formato internacional, solo dígitos. */
const EVENT = {
  babyNames: ['Diego Alessandro 3 años', 'Gael Emiliano 1 año'],
  date: '2026-12-27', // Formato AAAA-MM-DD para el contador y la fecha visible.
  countdownTime: '12:30', // Hora local de inicio del evento, formato HH:MM.
  ceremony: {
    time: '12:30 pm',
    venue: 'Iglesia Santo Domingo de Guzmán',
    address: 'Av Independencia Sur 3, Sta Cruz, 30600 Escuintla, Chis.',
    mapsUrl: 'https://www.google.com/maps/place/Parroquia+de+Santo+Domingo+de+Guzm%C3%A1n+%7C+Escuintla/@15.3187828,-92.6664516,16z/data=!4m10!1m2!2m1!1siglesia!3m6!1s0x8592130037a907a5:0xdd98045444b64151!8m2!3d15.3187731!4d-92.6570358!15sCgdpZ2xlc2lhWgkiB2lnbGVzaWGSAQZwYXJpc2iaAURDaTlEUVVsUlFVTnZaRU5vZEhsalJqbHZUMjFTVEZReU5VOWliWGcxVFRCYVdrNUlSbEJWTVVFMFlrUmFWMVF5WXhBQuABAPoBBAgAECE!16s%2Fg%2F11x2d5df4c?entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D'
  },
  party: {
    time: '14:00 pm',
    venue: 'Salon Las Rosas & Las Bugambilias',
    address: 'Barrio La Bendición , Escuintla, Chis.'
  },
  organizerWhatsApp: '5219622205606',
  mapsUrl: 'https://www.google.com/maps/place/Sal%C3%B3n+Jard%C3%ADn+Las+Rosas/@15.328845,-92.6557403,17z/data=!4m6!3m5!1s0x8592130021c13113:0x4e785ade08a830ce!8m2!3d15.328845!4d-92.6531815!16s%2Fg%2F11v_bc_qjk?entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D',
  parents: {
    father: 'Luis A. Lorenzana Morales ',
    mother: 'Gissela Muñoz Mendoza'
  },
  godparents: {
    godfather: 'Nombre del padrino',
    godmother: 'Lic. Nuvia Irene Hernández Muñoz'
  },
  family: 'La familia Lorenzana Muñoz'
};

const setText = (id, value) => {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
};
const babyNames = EVENT.babyNames.filter(name => name.trim());
const babyNamesText = babyNames.join(' & ');
const babyNameHeading = document.getElementById('baby-name');
if (babyNameHeading) {
  babyNameHeading.replaceChildren();
  babyNames.forEach((name, index) => {
    if (index > 0) {
      const separator = document.createElement('span');
      separator.className = 'baby-name-separator';
      separator.setAttribute('aria-hidden', 'true');
      separator.textContent = '&';
      babyNameHeading.append(separator);
    }
    const nameLine = document.createElement('span');
    nameLine.textContent = name;
    babyNameHeading.append(nameLine);
  });
  babyNameHeading.setAttribute('aria-label', babyNames.join(' y '));
}
const [eventYear, eventMonth, eventDay] = EVENT.date.split('-').map(Number);
const eventDate = new Date(eventYear, eventMonth - 1, eventDay);
const eventDateLabel = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })
  .format(eventDate).replace(/ de (\d{4})$/, ' del $1');
setText('event-date', eventDateLabel);
setText('ceremony-time', EVENT.ceremony.time);
setText('ceremony-venue', EVENT.ceremony.venue);
setText('ceremony-address', EVENT.ceremony.address);
setText('party-time', EVENT.party.time);
setText('party-venue', EVENT.party.venue);
setText('party-address', EVENT.party.address);
setText('family-signoff', EVENT.family);
setText('father-name', EVENT.parents.father);
setText('mother-name', EVENT.parents.mother);
setText('godfather-name', EVENT.godparents.godfather);
setText('godmother-name', EVENT.godparents.godmother);

function setMapsLink(id, url, searchText) {
  const link = document.getElementById(id);
  link.href = url.trim() || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchText)}`;
}
setMapsLink('ceremony-map-link', EVENT.ceremony.mapsUrl, `${EVENT.ceremony.venue} ${EVENT.ceremony.address}`);
setMapsLink('party-map-link', EVENT.mapsUrl, `${EVENT.party.venue} ${EVENT.party.address}`);

const [countdownHour, countdownMinute] = EVENT.countdownTime.split(':').map(Number);
const countdownTarget = new Date(eventYear, eventMonth - 1, eventDay, countdownHour || 0, countdownMinute || 0).getTime();
function updateCountdown() {
  const remaining = Math.max(0, countdownTarget - Date.now());
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  setText('countdown-days', String(days).padStart(2, '0'));
  setText('countdown-hours', String(hours).padStart(2, '0'));
  setText('countdown-minutes', String(minutes).padStart(2, '0'));
}
updateCountdown();
window.setInterval(updateCountdown, 60000);

// /invitacion/JUAN/p2; also accepts /invitacion/JUAN (one place by default).
const segments = location.pathname.split('/').filter(Boolean);
const invitationIndex = segments.lastIndexOf('invitacion');
const localPreview = new URLSearchParams(location.search);
const guestSlug = invitationIndex >= 0 ? segments[invitationIndex + 1] : (localPreview.get('invitacion') || '');
const countSlug = invitationIndex >= 0 ? segments[invitationIndex + 2] : (localPreview.get('cupo') ? `p${localPreview.get('cupo')}` : '');
const match = /^p(\d+)$/i.exec(countSlug || '');
const maxGuests = match ? Math.min(20, Math.max(1, Number(match[1]))) : 1;
const guestName = guestSlug ? decodeURIComponent(guestSlug).replace(/[-_]+/g, ' ').trim() : '';
const displayName = guestName ? guestName.replace(/\b\p{L}/gu, letter => letter.toLocaleUpperCase('es')) : '';
setText('guest-greeting', displayName ? `Querido(a)  ${displayName}` : 'Querida familia y amigos');
const noun = maxGuests === 1 ? 'persona' : 'personas';
document.getElementById('guest-limit').innerHTML = `Esta invitación es para <strong>${maxGuests} ${noun}</strong>.`;

const attendance = document.getElementById('attendance');
for (let count = 0; count <= maxGuests; count++) {
  const option = document.createElement('option'); option.value = String(count);
  option.textContent = count === 0 ? 'No podré asistir' : `${count} ${count === 1 ? 'persona' : 'personas'}`;
  attendance.append(option);
}
attendance.value = String(maxGuests);
const whatsappLink = document.getElementById('whatsapp-link');
function updateWhatsApp() {
  const count = Number(attendance.value);
  const attending = count > 0;
  const name = displayName || 'invitado/a';
  const message = attending
    ? `Hola, soy ${name}. Confirmo mi asistencia al bautizo de ${babyNamesText}. Asistiremos ${count} ${count === 1 ? 'persona' : 'personas'} (cupo asignado: ${maxGuests}). ¡Gracias por la invitación!`
    : `Hola, soy ${name}. Gracias por la invitación al bautizo de ${babyNamesText};pero no podré asistir.`;
  whatsappLink.textContent = attending ? 'Confirmar por WhatsApp' : 'Avisar por WhatsApp';
  whatsappLink.href = `https://wa.me/${EVENT.organizerWhatsApp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}
attendance.addEventListener('change', updateWhatsApp);
updateWhatsApp();

const letterScreen = document.getElementById('letter-screen');
const openInvitation = document.getElementById('open-invitation');
const invitation = document.getElementById('main-invitation');
const invitationAudio = document.getElementById('invitation-audio');
const audioControls = document.getElementById('audio-controls');
const audioPlayToggle = document.getElementById('audio-play-toggle');
const audioMuteToggle = document.getElementById('audio-mute-toggle');
const audioPlayIcon = document.getElementById('audio-play-icon');
const audioMuteIcon = document.getElementById('audio-mute-icon');
invitationAudio.volume = 0.38;
function updateAudioControls() {
  const paused = invitationAudio.paused;
  audioPlayIcon.textContent = paused ? '▶' : '❚❚';
  audioPlayToggle.setAttribute('aria-label', paused ? 'Reproducir música' : 'Pausar música');
  audioPlayToggle.title = paused ? 'Reproducir música' : 'Pausar música';
  audioMuteIcon.textContent = invitationAudio.muted ? '🔇' : '🔊';
  audioMuteToggle.setAttribute('aria-label', invitationAudio.muted ? 'Activar sonido' : 'Silenciar música');
  audioMuteToggle.title = invitationAudio.muted ? 'Activar sonido' : 'Silenciar música';
}
audioPlayToggle.addEventListener('click', () => {
  if (invitationAudio.paused) {
    const playRequest = invitationAudio.play();
    if (playRequest) playRequest.catch(() => {});
  } else {
    invitationAudio.pause();
  }
  updateAudioControls();
});
audioMuteToggle.addEventListener('click', () => {
  invitationAudio.muted = !invitationAudio.muted;
  updateAudioControls();
});
invitationAudio.addEventListener('play', updateAudioControls);
invitationAudio.addEventListener('pause', updateAudioControls);
invitationAudio.addEventListener('volumechange', updateAudioControls);
updateAudioControls();
openInvitation.addEventListener('click', () => {
  openInvitation.disabled = true;
  letterScreen.classList.add('opening');
  const playRequest = invitationAudio.play();
  if (playRequest) playRequest.catch(() => {});
  const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1000;
  window.setTimeout(() => {
    letterScreen.hidden = true;
    invitation.hidden = false;
    audioControls.hidden = false;
    document.body.classList.add('invitation-open');
    document.getElementById('invitation-title').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, delay);
});

const revealTargets = document.querySelectorAll(
  '#main-invitation > .invitation-part, #main-invitation > .family-section, #main-invitation > .event-details, #main-invitation > .rsvp, #main-invitation .event-card'
);
const scrollRevealTargets = Array.from(revealTargets).slice(1);
if (revealTargets[0]) revealTargets[0].classList.add('is-visible');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduceMotion || !('IntersectionObserver' in window)) {
  scrollRevealTargets.forEach(section => section.classList.add('is-visible'));
} else {
  scrollRevealTargets.forEach(section => section.classList.add('reveal-on-scroll'));
  const viewportHeight = window.innerHeight;
  const triggerTop = Math.round(viewportHeight * 0.69);
  const triggerBottom = Math.round(viewportHeight * 0.71);
  const bottomMargin = Math.max(0, viewportHeight - triggerBottom);
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: `-${triggerTop}px 0px -${bottomMargin}px 0px`, threshold: 0 });
  scrollRevealTargets.forEach(section => revealObserver.observe(section));
}
