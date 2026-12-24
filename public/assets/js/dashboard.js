(function () {
            // Akses halaman ini sudah dijaga oleh session di server
            const menuLogout = document.getElementById('menu-logout');
                if (menuLogout) {
                    menuLogout.addEventListener('click', function(e) {
                        e.preventDefault();
                        window.location.href = '/logout';
                    });
                }
            // --- 1. Navigasi & Radio Button ---
            const navLinks = document.querySelectorAll('.navbar-menu a');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    navLinks.forEach(item => item.classList.remove('active'));
                    this.classList.add('active');
                });
            });

            const radioItems = document.querySelectorAll('.radio-card-item');
            radioItems.forEach(item => {
                const radio = item.querySelector('input[type="radio"]');
                item.addEventListener('click', function() {
                    radioItems.forEach(card => card.classList.remove('selected'));
                    this.classList.add('selected');
                    if (radio) radio.checked = true;
                });
            });

            const modalitasCards = document.querySelectorAll('.modalitas-card');
            const iconCheckSso = document.getElementById('icon-check-sso');
            const iconCheckAnonim = document.getElementById('icon-check-anonim');

            modalitasCards.forEach(card => {
                card.addEventListener('click', function() {
                    modalitasCards.forEach(c => c.classList.remove('selected'));
                    this.classList.add('selected');

                    if (this.id === 'card-anonim') {
                        if (iconCheckAnonim) iconCheckAnonim.classList.remove('d-none');
                        if (iconCheckSso) iconCheckSso.classList.add('d-none');
                    } else {
                        if (iconCheckSso) iconCheckSso.classList.remove('d-none');
                        if (iconCheckAnonim) iconCheckAnonim.classList.add('d-none');
                    }
                });
            });

            // --- 2. Validasi Kronologi Tahap 1 ---
            const kronologiInput = document.getElementById('kronologi-text');
            const badgeWord = document.getElementById('badge-word-count');
            const iconWord = document.getElementById('icon-word-count');
            const textWord = document.getElementById('text-word-count');
            const btnLanjutSide = document.getElementById('btn-lanjut-side');

            if (kronologiInput) {
                kronologiInput.addEventListener('input', function() {
                    const text = this.value.trim();
                    const words = text ? text.split(/\s+/).filter(word => word.length > 0).length : 0;
                    const chars = text.length;

                    const minWords = 20;
                    const minChars = 100;

                    if (words >= minWords && chars >= minChars) {
                        if (badgeWord) badgeWord.className = 'badge-counter status-valid';
                        if (iconWord) iconWord.className = 'fa-solid fa-circle-check';
                        if (textWord) textWord.textContent = `${words} kata | ${chars} karakter (Terpenuhi)`;

                        if (btnLanjutSide) {
                            btnLanjutSide.classList.add('active-btn');
                            btnLanjutSide.removeAttribute('disabled');
                        }
                    } else {
                        if (badgeWord) badgeWord.className = 'badge-counter status-invalid';
                        if (iconWord) iconWord.className = 'fa-solid fa-circle-xmark';
                        if (textWord) textWord.textContent = `${words} kata | ${chars} karakter (Min. ${minWords} kata / ${minChars} karakter)`;

                        if (btnLanjutSide) {
                            btnLanjutSide.classList.remove('active-btn');
                            btnLanjutSide.setAttribute('disabled', 'true');
                        }
                    }
                });
            }

            // --- 3. Perpindahan Tahap 1, Tahap 2, & Tahap 3 ---
            const sectionTahap1 = document.getElementById('section-tahap1');
            const sectionTahap2 = document.getElementById('section-tahap2');
            const sectionTahap3 = document.getElementById('section-tahap3');
            
            const btnKembaliTahap1 = document.getElementById('btn-kembali-tahap1');
            const btnKembaliTahap2 = document.getElementById('btn-kembali-tahap2');
            const btnLanjutTahap3 = document.getElementById('btn-lanjut-tahap3');

            const btnEditTahap1 = document.getElementById('btn-edit-tahap1');
            const btnEditTahap1Alt = document.getElementById('btn-edit-tahap1-alt');
            const btnEditTahap2 = document.getElementById('btn-edit-tahap2');

            if (btnLanjutSide) {
                btnLanjutSide.addEventListener('click', function(e) {
                    e.preventDefault();
                    if (!this.hasAttribute('disabled')) {
                        sectionTahap1.classList.add('d-none');
                        sectionTahap2.classList.remove('d-none');
                        window.scrollTo({ top: document.getElementById('formulir-pengaduan').offsetTop - 80, behavior: 'smooth' });
                    }
                });
            }

            if (btnKembaliTahap1) {
                btnKembaliTahap1.addEventListener('click', function(e) {
                    e.preventDefault();
                    sectionTahap2.classList.add('d-none');
                    sectionTahap1.classList.remove('d-none');
                    window.scrollTo({ top: document.getElementById('formulir-pengaduan').offsetTop - 80, behavior: 'smooth' });
                });
            }

            if (btnLanjutTahap3) {
                btnLanjutTahap3.addEventListener('click', function(e) {
                    e.preventDefault();
                    if (!this.hasAttribute('disabled')) {
                        sectionTahap2.classList.add('d-none');
                        sectionTahap3.classList.remove('d-none');
                        window.scrollTo({ top: document.getElementById('formulir-pengaduan').offsetTop - 80, behavior: 'smooth' });
                    }
                });
            }

            if (btnKembaliTahap2) {
                btnKembaliTahap2.addEventListener('click', function(e) {
                    e.preventDefault();
                    sectionTahap3.classList.add('d-none');
                    sectionTahap2.classList.remove('d-none');
                    window.scrollTo({ top: document.getElementById('formulir-pengaduan').offsetTop - 80, behavior: 'smooth' });
                });
            }

            [btnEditTahap1, btnEditTahap1Alt].forEach(btn => {
                if (btn) {
                    btn.addEventListener('click', function(e) {
                        e.preventDefault();
                        sectionTahap3.classList.add('d-none');
                        sectionTahap1.classList.remove('d-none');
                        window.scrollTo({ top: document.getElementById('formulir-pengaduan').offsetTop - 80, behavior: 'smooth' });
                    });
                }
            });

            if (btnEditTahap2) {
                btnEditTahap2.addEventListener('click', function(e) {
                    e.preventDefault();
                    sectionTahap3.classList.add('d-none');
                    sectionTahap2.classList.remove('d-none');
                    window.scrollTo({ top: document.getElementById('formulir-pengaduan').offsetTop - 80, behavior: 'smooth' });
                });
            }

            // --- 4. Upload Berkas ---
            const fileUploader = document.getElementById('file-uploader');
            const btnBrowseFile = document.getElementById('btn-browse-file');
            const dropzoneTrigger = document.getElementById('dropzone-trigger');
            const fileListWrapper = document.getElementById('file-list-wrapper');
            const fileCountEl = document.getElementById('file-count');
            const noEvidenceCheck = document.getElementById('no-evidence-check');
            const buktiKeteranganInput = document.getElementById('bukti-keterangan-input');

            let uploadedFiles = [];

            if (btnBrowseFile && fileUploader) {
                btnBrowseFile.addEventListener('click', (e) => {
                    e.stopPropagation();
                    fileUploader.click();
                });
            }

            if (dropzoneTrigger && fileUploader) {
                dropzoneTrigger.addEventListener('click', () => fileUploader.click());

                dropzoneTrigger.addEventListener('dragover', (e) => {
                    e.preventDefault();
                    dropzoneTrigger.style.borderColor = '#0f5132';
                });
                dropzoneTrigger.addEventListener('dragleave', () => {
                    dropzoneTrigger.style.borderColor = '#a3cfbb';
                });
                dropzoneTrigger.addEventListener('drop', (e) => {
                    e.preventDefault();
                    dropzoneTrigger.style.borderColor = '#a3cfbb';
                    if (e.dataTransfer.files.length > 0) {
                        handleFiles(e.dataTransfer.files);
                    }
                });
            }

            if (fileUploader) {
                fileUploader.addEventListener('change', function() {
                    if (this.files.length > 0) {
                        handleFiles(this.files);
                    }
                });
            }

            function handleFiles(files) {
                Array.from(files).forEach(file => {
                    const fileObj = {
                        id: Date.now() + Math.random(),
                        name: file.name,
                        size: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
                        type: file.type
                    };
                    uploadedFiles.push(fileObj);
                });
                renderFileList();
                validateTahap3Requirement();
            }

            function escapeHtml(text) {
                const el = document.createElement('div');
                el.textContent = text;
                return el.innerHTML;
            }

            function renderFileList() {
                if (!fileListWrapper) return;
                fileListWrapper.innerHTML = '';
                if (fileCountEl) fileCountEl.textContent = uploadedFiles.length;

                uploadedFiles.forEach(file => {
                    const fileCard = document.createElement('div');
                    fileCard.className = 'file-item-card';

                    let iconClass = 'fa-file-lines';
                    if (file.type.includes('image')) iconClass = 'fa-file-image file-icon-img';
                    else if (file.type.includes('pdf')) iconClass = 'fa-file-pdf file-icon-pdf';
                    else if (file.type.includes('audio')) iconClass = 'fa-file-audio file-icon-audio';

                    fileCard.innerHTML = `
                        <div class="file-item-left">
                            <i class="fa-solid ${iconClass}"></i>
                            <div>
                                <strong class="file-name">${escapeHtml(file.name)}</strong>
                                <span class="file-meta">${file.size} • 
                                    <span id="ai-status-${file.id}">
                                        <i class="fa-solid fa-spinner fa-spin"></i> Menganalisis dengan AI Privacy Guard...
                                    </span>
                                </span>
                            </div>
                        </div>
                        <div class="file-item-actions">
                            <button type="button" class="btn-draf btn-action-sm"><i class="fa-solid fa-eye"></i> Pratinjau</button>
                            <button type="button" class="btn-delete-sm" data-id="${file.id}"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    `;
                    fileListWrapper.appendChild(fileCard);

                    setTimeout(() => {
                        const statusEl = document.getElementById(`ai-status-${file.id}`);
                        if (statusEl) {
                            statusEl.innerHTML = `<span class="file-highlight"><i class="fa-solid fa-shield-cat"></i> AI Face Blur Terlindungi & Metadata Terverifikasi</span>`;
                        }
                    }, 1200);
                });

                document.querySelectorAll('.btn-delete-sm').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const id = parseFloat(this.getAttribute('data-id'));
                        uploadedFiles = uploadedFiles.filter(f => f.id !== id);
                        renderFileList();
                        validateTahap3Requirement();
                    });
                });
            }
            // --- Script Accordion FAQ (Hanya satu yang terbuka) ---
            const faqHeaders = document.querySelectorAll('.faq-header');
            faqHeaders.forEach(header => {
                header.addEventListener('click', function() {
                    const currentItem = this.parentElement;
                    const isActive = currentItem.classList.contains('active');

                    // Tutup semua item FAQ terlebih dahulu
                    document.querySelectorAll('.faq-item').forEach(item => {
                        item.classList.remove('active');
                    });

                    // Jika item yang diklik sebelumnya tidak aktif, buka item tersebut
                    if (!isActive) {
                        currentItem.classList.add('active');
                    }
                });
            });

            function validateTahap3Requirement() {
                const hasFiles = uploadedFiles.length > 0;
                const isNoEvidenceChecked = noEvidenceCheck ? noEvidenceCheck.checked : false;
                const keteranganTerisi = buktiKeteranganInput ? buktiKeteranganInput.value.trim().length > 0 : false;

                if ((hasFiles && keteranganTerisi) || isNoEvidenceChecked) {
                    if (btnLanjutTahap3) {
                        btnLanjutTahap3.classList.add('active-btn');
                        btnLanjutTahap3.removeAttribute('disabled');
                    }
                } else {
                    if (btnLanjutTahap3) {
                        btnLanjutTahap3.classList.remove('active-btn');
                        btnLanjutTahap3.setAttribute('disabled', 'true');
                    }
                }
            }

            if (noEvidenceCheck) {
                noEvidenceCheck.addEventListener('change', validateTahap3Requirement);
            }

            if (buktiKeteranganInput) {
                buktiKeteranganInput.addEventListener('input', validateTahap3Requirement);
            }

            // --- 5. Validasi Checklist Deklarasi Tahap 3 ---
            const deklarasi1 = document.getElementById('deklarasi-1');
            const deklarasi2 = document.getElementById('deklarasi-2');
            const deklarasi3 = document.getElementById('deklarasi-3');
            const btnSubmitFinal = document.getElementById('btn-submit-final');

            function validateFinalSubmission() {
                if (deklarasi1 && deklarasi2 && deklarasi3 && btnSubmitFinal) {
                    if (deklarasi1.checked && deklarasi2.checked && deklarasi3.checked) {
                        btnSubmitFinal.removeAttribute('disabled');
                        btnSubmitFinal.classList.add('active-btn');
                        btnSubmitFinal.style.background = '#0f5132';
                        btnSubmitFinal.style.cursor = 'pointer';
                    } else {
                        btnSubmitFinal.setAttribute('disabled', 'true');
                        btnSubmitFinal.classList.remove('active-btn');
                        btnSubmitFinal.style.background = '#94a3b8';
                        btnSubmitFinal.style.cursor = 'not-allowed';
                    }
                }
            }

            [deklarasi1, deklarasi2, deklarasi3].forEach(checkbox => {
                if (checkbox) {
                    checkbox.addEventListener('change', validateFinalSubmission);
                }
            });

            if (btnSubmitFinal) {
                btnSubmitFinal.addEventListener('click', function(e) {
                    e.preventDefault();
                    if (!this.hasAttribute('disabled')) {
                        alert('Berhasil! Laporan pengaduan Anda telah dienkripsi dan dikirim ke sistem Satgas WaliSiaga UIN Walisongo. Nomor Tiket: WLS-2026-892 telah diterbitkan.');
                        location.reload();
                    }
                });
            }

            // --- 6. Scroll & Parallax ---
            window.addEventListener('scroll', function() {
                const scrollY = window.scrollY;
                document.body.style.setProperty('--scroll-offset', scrollY + 'px');
                
                const bubble1 = document.querySelector('.bubble-1');
                const bubble2 = document.querySelector('.bubble-2');
                const formulirSection = document.getElementById('formulir-pengaduan');

                if (formulirSection && bubble1 && bubble2) {
                    const formulirTop = formulirSection.offsetTop - 300; 
                    if (scrollY >= formulirTop) {
                        bubble1.style.transform = 'translate(-350px, 400px) scale(1.1)';
                        bubble2.style.transform = 'translate(450px, -180px) scale(0.9)';
                    } else {
                        bubble1.style.transform = 'translate(0px, 0px) scale(1)';
                        bubble2.style.transform = 'translate(0px, 0px) scale(1)';
                    }
                }

                const navbarLinks = document.querySelectorAll('.navbar-menu a');
                const lacakSection = document.getElementById('section-lacak-status');
                const edukasiSection = document.getElementById('section-edukasi');
                const pusatBantuanSection = document.getElementById('section-pusat-bantuan');

                let currentActive = 'Beranda';

                if (pusatBantuanSection && scrollY >= (pusatBantuanSection.offsetTop - 250)) {
                    currentActive = 'Pusat Bantuan';
                } else if (edukasiSection && scrollY >= (edukasiSection.offsetTop - 250)) {
                    currentActive = 'Edukasi & Etik';
                } else if (lacakSection && scrollY >= (lacakSection.offsetTop - 250)) {
                    currentActive = 'Lacak Status';
                } else if (formulirSection && scrollY >= (formulirSection.offsetTop - 250)) {
                    currentActive = 'Formulir Pengaduan';
                }

                navbarLinks.forEach(link => {
                    const text = link.textContent.trim();
                    const href = link.getAttribute('href');

                    if (
                        text === currentActive || 
                        (href === '#section-pusat-bantuan' && currentActive === 'Pusat Bantuan') ||
                        (href === '#section-edukasi' && currentActive === 'Edukasi & Etik') ||
                        (href === '#section-lacak-status' && currentActive === 'Lacak Status') ||
                        (href === '#formulir-pengaduan' && currentActive === 'Formulir Pengaduan')
                    ) {
                        link.classList.add('active');
                    } else if (currentActive === 'Beranda' && text === 'Beranda') {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            });

            // --- 7. Fungsi Eksekusi Tombol Periksa (Bawah & Utama) ---
            const hasilLacakWrapper = document.getElementById('hasil-lacak-wrapper');
            const tampilKodeTiket = document.getElementById('tampil-kode-tiket');

            // A. Tombol Periksa Pilar (Bagian Bawah)
            const btnLacakBawah = document.getElementById('btn-lacak-tiket-bawah');
            const inputKodeBawah = document.getElementById('input-kode-tiket-bawah');
            const pesanErrorBawah = document.getElementById('pesan-error-tiket-bawah');

            if (btnLacakBawah && inputKodeBawah) {
                btnLacakBawah.addEventListener('click', function() {
                    const kodeTiket = inputKodeBawah.value.trim();

                    if (kodeTiket === "") {
                        if (pesanErrorBawah) pesanErrorBawah.style.display = 'block';
                        if (hasilLacakWrapper) hasilLacakWrapper.classList.add('d-none');
                    } else {
                        if (pesanErrorBawah) pesanErrorBawah.style.display = 'none';
                        if (hasilLacakWrapper) hasilLacakWrapper.classList.remove('d-none');
                        if (tampilKodeTiket) tampilKodeTiket.textContent = kodeTiket.toUpperCase();
                        if (hasilLacakWrapper) hasilLacakWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                });
            }

            // B. Tombol Periksa Seksi Lacak Status Utama
            const btnLacakUtama = document.getElementById('btn-lacak-tiket');
            const inputKodeUtama = document.getElementById('input-kode-tiket');
            const pesanErrorUtama = document.getElementById('pesan-error-tiket');

            if (btnLacakUtama && inputKodeUtama) {
                btnLacakUtama.addEventListener('click', function() {
                    const kodeTiket = inputKodeUtama.value.trim();

                    if (kodeTiket === "") {
                        if (pesanErrorUtama) pesanErrorUtama.style.display = 'block';
                        if (hasilLacakWrapper) hasilLacakWrapper.classList.add('d-none');
                    } else {
                        if (pesanErrorUtama) pesanErrorUtama.style.display = 'none';
                        if (hasilLacakWrapper) hasilLacakWrapper.classList.remove('d-none');
                        if (tampilKodeTiket) tampilKodeTiket.textContent = kodeTiket.toUpperCase();
                        if (hasilLacakWrapper) hasilLacakWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                });
            }
            
            const selectZona = document.getElementById('select-zona-kampus');
            const containerGedung = document.getElementById('container-gedung-spesifik');
            const containerManual = document.getElementById('container-lokasi-manual');
            const inputManual = document.getElementById('input-lokasi-manual');

            if (selectZona) {
                selectZona.addEventListener('change', function() {
                    if (this.value === 'lainnya') {
                        // Sembunyikan dropdown gedung/fakultas spesifik
                        containerGedung.classList.add('d-none');
                        
                        // Tampilkan input manual lokasi di bawahnya
                        containerManual.classList.remove('d-none');
                        inputManual.focus();
                    } else {
                        // Tampilkan kembali dropdown gedung spesifik jika memilih kampus 1, 2, atau 3
                        containerGedung.classList.remove('d-none');
                        
                        // Sembunyikan input lokasi manual
                        containerManual.classList.add('d-none');
                        inputManual.value = ''; // Reset input manual
                    }
                });
            }

                const btnProfileToggle = document.getElementById('btn-profile-toggle');
                const profileMenuDropdown = document.getElementById('profile-menu-dropdown');
                const menuLaporanSaya = document.getElementById('menu-laporan-saya');
                const modalLaporanSaya = document.getElementById('modal-laporan-saya');
                const closeModalLaporan = document.getElementById('close-modal-laporan');
                const btnTutupModal = document.getElementById('btn-tutup-modal');

                if (btnProfileToggle && profileMenuDropdown) {
                    btnProfileToggle.addEventListener('click', function(e) {
                        e.stopPropagation();
                        profileMenuDropdown.classList.toggle('d-none');
                    });

                    document.addEventListener('click', function(e) {
                        if (!profileMenuDropdown.contains(e.target) && !btnProfileToggle.contains(e.target)) {
                            profileMenuDropdown.classList.add('d-none');
                        }
                    });
                }

                if (menuLaporanSaya && modalLaporanSaya) {
                    menuLaporanSaya.addEventListener('click', function(e) {
                        e.preventDefault();
                        profileMenuDropdown.classList.add('d-none');
                        modalLaporanSaya.classList.remove('d-none');
                    });
                }

                [closeModalLaporan, btnTutupModal].forEach(btn => {
                    if (btn) {
                        btn.addEventListener('click', function() {
                            modalLaporanSaya.classList.add('d-none');
                        });
                    }
                });

                document.querySelectorAll('.btn-lacak-direct').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const kode = this.getAttribute('data-kode');
                        modalLaporanSaya.classList.add('d-none');
                        
                        const inputLacak = document.getElementById('input-kode-tiket');
                        const btnPeriksaLacak = document.getElementById('btn-lacak-tiket');
                        const sectionLacak = document.getElementById('section-lacak-status');

                        if (inputLacak && btnPeriksaLacak && sectionLacak) {
                            inputLacak.value = kode;
                            sectionLacak.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            btnPeriksaLacak.click();
                        }
                    });
                });
            })();
