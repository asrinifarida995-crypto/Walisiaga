// Database Rincian Laporan Sesuai Data Pengguna
    const records = {
      "WLS-2026-001": {
        title: "Perundungan & Kerusakan Fasilitas di Perpustakaan",
        location: "Kampus 3 · Perpustakaan Pusat (Lantai 2)",
        category: "Perundungan & Kerusakan Fasilitas",
        priority: "TINGGI",
        nama: "Ahmad Faiz Al-Faruqi",
        nim: "2101026048 – Fak. Syari'ah & Hukum",
        modalitas: "SSO Terverifikasi (Identitas Dilindungi)",
        chronology: "\"Pada hari Minggu, 18 Mei 2025 sekitar pukul 14:30 WIB di area tangga darurat Gedung B FITK Kampus 3, terjadi insiden perundungan serta kontak tanpa izin yang disaksikan oleh rekan mahasiswa, disertai kerusakan properti fasilitas umum berupa pintu loker.\"",
        date: "12 Mei 2026",
        place: "Kampus 3 · Perpustakaan Pusat",
        badgeClass: "investigate",
        badgeText: "Dalam Investigasi & Penanganan",
        files: [
          { name: "foto_tkp_tangga_fitk_2.jpg", size: "2.4 MB • AI Face Blur Aktif", icon: "fa-file-image", color: "" },
          { name: "kronologi_chat_whatsapp.pdf", size: "1.1 MB • Dokumen Digital", icon: "fa-file-pdf", color: "is-pdf" }
        ]
      },
      "WS-2026-0148": {
        title: "Lampu penerangan redup di koridor gedung",
        location: "Gedung B, lantai 2",
        category: "Fasilitas Kampus",
        priority: "SEDANG",
        nama: "SSO Terverifikasi",
        nim: "NIM & Nama Terlindungi",
        modalitas: "SSO Terverifikasi",
        chronology: "Pada 21 Oktober 2026 sekitar pukul 18.40 WIB, pelapor melewati koridor lantai dua Gedung B dan mendapati beberapa lampu penerangan tidak menyala dengan baik. Kondisi tersebut membuat sebagian jalur menjadi redup.",
        date: "22 Oktober 2026",
        place: "FST · Gedung B",
        badgeClass: "investigate",
        badgeText: "Investigasi Lapangan",
        files: [
          { name: "foto_koridor.jpg", size: "1.8 MB • JPG", icon: "fa-file-image", color: "" },
          { name: "catatan_lokasi.pdf", size: "420 KB • PDF", icon: "fa-file-pdf", color: "is-pdf" }
        ]
      },
      "WS-2026-0147": {
        title: "Laporan dugaan pelanggaran kode etik",
        location: "Perpustakaan Pusat · Area Baca",
        category: "Kode Etik",
        priority: "TINGGI",
        nama: "Anonim",
        nim: "Tidak Ditampilkan (Kerahasiaan Penuh)",
        modalitas: "Lapor Anonim / Rahasia Penuh",
        chronology: "Pelapor menyampaikan adanya dugaan perilaku yang tidak sesuai dengan tata tertib penggunaan ruang bersama di perpustakaan. Laporan masuk via jalur anonim.",
        date: "22 Oktober 2026",
        place: "Perpustakaan Pusat",
        badgeClass: "verify",
        badgeText: "Dalam Verifikasi",
        files: [
          { name: "catatan_kejadian.pdf", size: "950 KB • PDF", icon: "fa-file-pdf", color: "is-pdf" }
        ]
      }
    };

    function selectTicket(id, element) {
      document.querySelectorAll('.ticket-card').forEach(card => card.classList.remove('selected'));
      element.classList.add('selected');

      const data = records[id];
      if (!data) return;

      document.getElementById('detailCode').textContent = id;
      document.getElementById('detailTitle').textContent = data.title;
      document.getElementById('detailDate').textContent = data.date;
      document.getElementById('detailPlace').textContent = data.place;
      document.getElementById('detailLocation').textContent = data.location;
      document.getElementById('detailCategory').textContent = data.category;
      document.getElementById('detailPriority').textContent = data.priority;
      document.getElementById('detailNama').textContent = data.nama;
      document.getElementById('detailNim').textContent = data.nim;
      document.getElementById('detailModalitas').textContent = data.modalitas;
      document.getElementById('detailChronology').textContent = data.chronology;

      const badge = document.getElementById('detailBadge');
      badge.className = `badge ${data.badgeClass}`;
      badge.textContent = data.badgeText;

      const attachmentsContainer = document.getElementById('detailAttachments');
      attachmentsContainer.innerHTML = '';
      data.files.forEach(file => {
        attachmentsContainer.innerHTML += `
          <div class="attachment-card">
            <div class="attachment-icon ${file.color}"><i class="fa-solid ${file.icon}"></i></div>
            <div class="attachment-info">
              <strong>${file.name}</strong>
              <span>${file.size}</span>
            </div>
          </div>
        `;
      });
    }

    function saveAdminUpdate() {
      const id = document.getElementById('detailCode').textContent;
      const statusText = document.getElementById('statusSelect').options[document.getElementById('statusSelect').selectedIndex].text;
      alert(`Berhasil! Status laporan ${id} telah diperbarui menjadi: "${statusText}". Data tersimpan pada sistem.`);
    }

    // Filter Interaktif untuk Kartu Tiket Horizontal
    document.querySelectorAll('.filter').forEach(btn => {
      btn.addEventListener('click', function() {
        document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const filterValue = this.getAttribute('data-filter');
        const cards = document.querySelectorAll('.ticket-card');

        cards.forEach(card => {
          if (filterValue === 'all') {
            card.style.display = 'flex';
          } else {
            const badge = card.querySelector('.badge');
            if (badge && badge.classList.contains(filterValue)) {
              card.style.display = 'flex';
            } else {
              card.style.display = 'none';
            }
          }
        });
      });
    });
  
    document.querySelectorAll('[data-ticket]').forEach(card => card.addEventListener('click', () => selectTicket(card.dataset.ticket, card)));
    document.getElementById('btnSimpan').addEventListener('click', saveAdminUpdate);
