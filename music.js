// Musik latar "Kejaran di Sawah". Taruh MP3 di folder ost/
(() => {
  const VOLUME = 0.5;
  const audio = new Audio();   // satu pemutar saja, biar aman di HP
  const posisi = {};           // lagu utama lanjut dari posisi terakhir
  let lagu = '', utama = 'utama1', siap = false;

  // Pesan di layar kalau lagu gagal dimuat
  const info = document.createElement('div');
  info.style.cssText = 'position:fixed;left:8px;right:8px;top:40px;z-index:99;padding:8px;border-radius:8px;background:#7a0d16;color:#fff;font:13px monospace;text-align:center;pointer-events:none';
  info.hidden = true;
  document.body.append(info);
  const lapor = teks => { info.textContent = teks; info.hidden = false; };
  audio.addEventListener('error', () => lapor('Musik tidak ketemu: ' + audio.src));
  audio.addEventListener('playing', () => { info.hidden = true; });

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
    else if (audio.paused && !audio.error) audio.play().catch(e => lapor('Musik gagal diputar: ' + e.name));
  }

  // Browser baru mengizinkan suara setelah layar disentuh
  const mulai = () => { siap = true; cek(); };
  addEventListener('pointerup', mulai, true);
  addEventListener('click', mulai, true);
  addEventListener('keydown', mulai, true);
  document.addEventListener('visibilitychange', cek);
  setInterval(cek, 300);
})();
