// Musik latar "Kejaran di Sawah". Taruh MP3 di folder ost/
(() => {
  const VOLUME = 0.5;
  const audio = new Audio();   // satu pemutar saja, biar aman di HP
  const posisi = {};           // lagu utama lanjut dari posisi terakhir
  let lagu = '', utama = 'utama1', siap = false;

  // Status dibaca langsung dari variabel game
  function pilih() {
    if (!document.getElementById('o').hidden || window.jeda) return 'menu';
    if (domeOn || rtFase || pjEnd ||
        document.getElementById('w').classList.contains('cine')) return 'domain';
    if (ultra) return 'ultraviolence';
    if (overload) return 'overload';
    return utama;
  }

  function putar(nama) {
    if (lagu.startsWith('utama')) posisi[lagu] = audio.currentTime;
    lagu = nama;
    audio.src = 'ost/' + nama + '.mp3';
    audio.loop = !nama.startsWith('utama');
    audio.currentTime = posisi[nama] || 0;
  }

  // utama1 dan utama2 bergantian
  audio.addEventListener('ended', () => {
    posisi[lagu] = 0;
    utama = lagu === 'utama1' ? 'utama2' : 'utama1';
    lagu = '';
    putar(utama);
  });

  function cek() {
    if (!siap) return;
    const nama = pilih();
    if (nama !== lagu) putar(nama);
    audio.volume = VOLUME;
    const diam = document.hidden || (window.setelan && !setelan.suara);
    if (diam) audio.pause();
    else if (audio.paused && !audio.error) audio.play().catch(() => {});
  }

  // Browser baru mengizinkan suara setelah layar disentuh
  const mulai = () => { siap = true; cek(); };
  addEventListener('pointerup', mulai);
  addEventListener('click', mulai);
  addEventListener('keydown', mulai);
  document.addEventListener('visibilitychange', cek);
  setInterval(cek, 300);
})();
