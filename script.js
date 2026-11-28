const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const tabs = document.querySelectorAll('.tab');
const cards = document.querySelectorAll('.material-card');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(item => item.classList.remove('active'));
  tab.classList.add('active');
  const filter = tab.dataset.filter;
  cards.forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.partisi !== filter;
  });
}));

const materials = {
  hmsi: {
    partisi: 'PARTISI 1 · MATERI 1', category: 'PENGENALAN ORGANISASI',
    title: 'Tentang HMSI', speaker: 'Nabil Nur Fauzan & Syukri Mar-Am, S.Kom.',
    body: `<p>HMSI atau Himpunan Mahasiswa Sistem Informasi dibentuk pada 23 Juli 2016. Dalam rangkuman materi, HMSI dijelaskan sebagai sarana yang komunikatif dan akomodatif, sekaligus menjadi penghubung kegiatan akademik dan non-akademik. HMSI juga menyalurkan informasi mengenai berbagai perlombaan.</p><h3>Visi dan Misi</h3><p>Mewujudkan mahasiswa Sistem Informasi MIPA yang inovatif dan adaptif.</p>`,
    reflection: 'Saya memahami bahwa organisasi mahasiswa dapat menjadi ruang untuk berkomunikasi, memperoleh informasi, dan menghubungkan kegiatan akademik maupun non-akademik. Sebagai mahasiswa Sistem Informasi, saya ingin ikut menjadi pribadi yang inovatif dan adaptif.'
  },
  si: {
    partisi: 'PARTISI 1 · MATERI 2', category: 'DUNIA AKADEMIK',
    title: 'Sistem Informasi', speaker: 'Devi Gusmita, S.Kom., M.Kom.',
    body: `<p>Sistem Informasi merupakan hubungan antara tiga unsur, yaitu teknologi, manajemen, dan bisnis. Ketiganya saling berkaitan dalam ruang lingkup Sistem Informasi.</p><h3>Etika komunikasi di lingkungan perkuliahan</h3><ul><li>Memperhatikan sopan santun ketika menyampaikan gagasan.</li><li>Menjaga cara berkomunikasi dengan baik.</li><li>Memperhatikan waktu komunikasi, yaitu pada jam kerja.</li></ul>`,
    reflection: 'Saya mendapat pemahaman bahwa Sistem Informasi tidak hanya berkaitan dengan teknologi, tetapi juga berhubungan dengan manajemen dan bisnis. Saya juga perlu membiasakan komunikasi yang sopan serta memperhatikan waktu ketika menghubungi orang lain.'
  },
  'public-speaking': {
    partisi: 'PARTISI 2 · MATERI 1', category: 'KETERAMPILAN KOMUNIKASI',
    title: 'Public Speaking', speaker: 'Irwansyah',
    body: `<p>Public speaking adalah teknik untuk memengaruhi pendengar ketika berbicara di hadapan khalayak ramai atau di depan umum. Penyampaian yang baik tidak hanya bergantung pada isi pembicaraan, tetapi juga cara pembicara membawakannya.</p><h3>Hal penting dalam public speaking</h3><ul><li>Menjaga penampilan agar tetap rapi.</li><li>Menggunakan tata bahasa yang terstruktur.</li><li>Menjaga kontak mata dengan pendengar.</li><li>Menggunakan gesture yang tepat agar pendengar merasa nyaman dan percaya terhadap hal yang disampaikan.</li></ul>`,
    reflection: 'Saya belajar bahwa keberanian berbicara di depan umum perlu didukung persiapan dan cara penyampaian yang baik. Penampilan, susunan bahasa, kontak mata, dan gesture dapat membantu pesan diterima dengan lebih nyaman.'
  },
  psikologi: {
    partisi: 'PARTISI 2 · MATERI 2', category: 'PENGEMBANGAN DIRI',
    title: 'Psikologi', speaker: 'Fitri',
    body: `<p>Materi ini membahas pentingnya menjaga kesehatan psikologis, terutama bagi mahasiswa yang sedang mengalami masa transisi dari pendidikan tingkat SMA ke perkuliahan. Budaya pembelajaran yang berbeda dan tekanan selama perkuliahan dapat membuat mahasiswa mengalami stres.</p><p>Materi juga mengajak mahasiswa mengenal diri lebih dalam dengan menuliskan hal-hal yang dialami melalui Kompas Jiwa.</p><h3>Lima bagian Kompas Jiwa</h3><ul><li><b>Titik Balik</b></li><li><b>Modal Awal</b></li><li><b>Celah Pertumbuhan</b></li><li><b>Potensi Diri</b></li><li><b>Arah Hidup</b></li></ul>`,
    reflection: 'Saya menyadari bahwa masa peralihan menuju dunia perkuliahan merupakan proses penyesuaian. Mengenal diri melalui Kompas Jiwa dapat menjadi cara untuk melihat pengalaman, modal yang dimiliki, ruang untuk berkembang, potensi, dan arah yang ingin dituju.'
  }
};
const dialog = document.getElementById('materialDialog');
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => {
  const item = materials[button.dataset.open];
  document.getElementById('dialogPartisi').textContent = item.partisi;
  document.getElementById('dialogCategory').textContent = item.category;
  document.getElementById('dialogTitle').textContent = item.title;
  document.getElementById('dialogSpeaker').textContent = `Pemateri: ${item.speaker}`;
  document.getElementById('dialogBody').innerHTML = item.body;
  document.getElementById('dialogReflection').textContent = item.reflection;
  dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
