(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Data Studi Kasus Proyek (selaras dengan CV M Rizki, S.Kom)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'rag-hukum',
      date: 'Generative AI & LLM · Pipeline End-to-End',
      title: 'Asisten Hukum Berbasis Hybrid RAG',
      subtitle: 'FAISS (BAAI/bge-m3) + BM25 + RRF pada 4 Regulasi Indonesia',
      role: 'AI / LLM Engineer',
      achievement: '1.949 Halaman · 3.242 Chunks · Sitasi Otomatis',
      overview:
        'Sistem tanya-jawab berbasis dokumen hukum Indonesia (UU Nomor 6 Tahun 2023, PP Nomor 5 Tahun 2021, PP Nomor 35 Tahun 2021, dan PP Nomor 51 Tahun 2023) dengan total 1.949 halaman yang dipecah menjadi 3.242 chunks. Menggabungkan retrieval semantik padat (FAISS + BAAI/bge-m3), retrieval leksikal (BM25Okapi), Weighted Reciprocal Rank Fusion, filter metadata, dan model Llama 3.2 3B + adapter LoRA.',
      contributions: [
        'Membangun pipeline ingestion PDF dengan RecursiveCharacterTextSplitter (chunk_size=1000, overlap=200) beserta pengayaan metadata (document, category, year, page_number).',
        'Mengimplementasikan Hybrid Retrieval: Dense Vector BAAI/bge-m3 di FAISS (bobot 2.0) dan BM25Okapi (bobot 1.0) via Reciprocal Rank Fusion (rrf_k=60), dilengkapi filter metadata dan citation formatter otomatis.',
        'Mengintegrasikan LLM terkuantisasi 4-bit (BitsAndBytes NF4) dengan adapter PEFT kiyri/llama32-legal-lora serta menjalankan evaluasi otomatis 10 pertanyaan hukum (rata-rata 4.2 dokumen terambil, 35.26 detik/kueri di Tesla T4).',
      ],
      tags: ['LangChain', 'FAISS', 'BAAI/bge-m3', 'BM25 + RRF', 'BitsAndBytes 4-bit', 'PEFT LoRA'],
      externalLinks: [
        { label: 'Model Adapter di Hugging Face ↗', url: 'https://huggingface.co/kiyri/llama32-legal-lora' },
      ],
      downloadFile: { label: 'Download Notebook (.ipynb) ↓', url: 'projects/rag-hukum-indonesia.ipynb', name: 'rag-hukum-indonesia.ipynb' },
      repoUrl: 'https://github.com/Riskiy890/rag-hukum-indonesia',
      ragMeta: true,
    },
    {
      id: 'finetuning-llama',
      date: 'Generative AI & LLM · Published on Hugging Face',
      title: 'Fine-Tuning Llama 3.2 3B (QLoRA)',
      subtitle: 'Supervised Fine-Tuning Bahasa Indonesia dengan Unsloth & TRL',
      role: 'AI / LLM Engineer',
      achievement: 'Model Publik di Hugging Face · 0.75% Trainable Params',
      overview:
        'Melakukan supervised fine-tuning (SFT) pada model unsloth/llama-3.2-3b-instruct-unsloth-bnb-4bit menggunakan dataset instruksi Bahasa Indonesia Ichsan2895/alpaca-gpt4-indonesian (49.969 baris; 44.972 latih & 4.997 validasi). Melatih adapter QLoRA secara efisien di GPU Tesla T4 (14.56 GB VRAM) dan mempublikasikan adapter LoRA maupun versi merged 16-bit ke Hugging Face Hub.',
      contributions: [
        'Menyiapkan pipeline dataset (pembersihan kolom, split 90/10, dan formatting prompt memakai chat_template Llama 3.1).',
        'Menerapkan QLoRA (r=16, lora_alpha=16, 7 target modules: q/k/v/o/gate/up/down_proj) sehingga hanya 24.313.856 dari 3.237.063.680 parameter (0.7511%) yang dilatih.',
        'Melatih 800 langkah dengan TRL SFTTrainer (effective batch size 8, learning_rate=2e-4, cosine scheduler, adamw_8bit) lalu mempublikasikan hasil ke Hugging Face Hub.',
      ],
      tags: ['Unsloth', 'TRL SFTTrainer', 'PEFT QLoRA', 'Llama 3.2 3B', 'Hugging Face Hub', 'PyTorch'],
      externalLinks: [
        { label: 'Adapter LoRA (HF) ↗', url: 'https://huggingface.co/kiyri/llama32-legal-lora' },
        { label: 'Merged 16-bit (HF) ↗', url: 'https://huggingface.co/kiyri/llama32-legal-lora-16bit' },
      ],
      downloadFile: { label: 'Download Notebook (.ipynb) ↓', url: 'projects/llama32-qlora-indonesian.ipynb', name: 'llama32-qlora-indonesian.ipynb' },
      repoUrl: 'https://github.com/Riskiy890/llama32-qlora-indonesian',
      loraMeta: true,
    },
    {
      id: 'sarima-prophet',
      date: 'April 2025 · Skripsi S1 Ilmu Komputer',
      title: 'Peramalan Penjualan Top Up Game: SARIMA vs Prophet',
      subtitle: 'Studi Komparasi Deret Waktu (Januari 2022 – September 2024)',
      role: 'Peneliti & Data Scientist',
      achievement: 'SARIMA RMSE 0.9514 · Prophet MAE 0.7054',
      overview:
        'Penelitian skripsi untuk memprediksi volume transaksi harian layanan top up game menggunakan 4.126 transaksi sukses dari 5 kategori game (Free Fire, Mobile Legends A, PUBG Mobile (id), Valorant, dan Arena Of Valor). Pipeline mencakup pembersihan data, uji stasioneritas ADF, dekomposisi musiman, perbandingan SARIMA vs Prophet dengan split kronologis 70/30, hingga antarmuka prediksi 30 hari ke depan.',
      contributions: [
        'Membersihkan dan mengagregasi 4.126 transaksi sukses (trans.xls) ke deret waktu harian 5 kategori game (2.287 baris harian, 972 tanggal aktif).',
        'Melakukan uji stasioneritas Augmented Dickey-Fuller (ADF = -7.5322, p-value = 3.55e-11), dekomposisi musiman aditif, serta plot ACF & PACF.',
        'Melatih dan mengevaluasi SARIMA(1,1,1)×(1,1,1,12) dan Prophet (additive + monthly seasonality, fourier_order=5) serta membangun fungsi peramalan interaktif 30 hari per game.',
      ],
      tags: ['Python', 'Pandas', 'Statsmodels (SARIMAX)', 'Prophet', 'Scikit-learn', 'Matplotlib'],
      hasForecastDemo: true,
      downloadFile: { label: 'Download Notebook Skripsi (.ipynb) ↓', url: 'projects/sarima-prophet-game-sales.ipynb', name: 'sarima-prophet-game-sales.ipynb' },
      repoUrl: 'https://github.com/Riskiy890/sarima-prophet-game-sales',
      codeSnippet: `def train_sarima(train_data):
    model = SARIMAX(
        train_data,
        order=(1, 1, 1),
        seasonal_order=(1, 1, 1, 12)
    )
    return model.fit(disp=False)

def train_prophet(train_data):
    model = Prophet(seasonality_mode='additive')
    model.add_seasonality(
        name='monthly', period=30.5, fourier_order=5
    )
    model.fit(train_data)
    return model`,
    },
    {
      id: 'rekomendasi-film',
      date: 'Proyek Machine Learning Terapan',
      title: 'Sistem Rekomendasi Film',
      subtitle: 'Content-Based Filtering & RecommenderNet (The Movies Dataset)',
      role: 'ML Engineer / Developer',
      achievement: 'Val RMSE 0.2118 · Precision@5 100%',
      overview:
        'Sistem rekomendasi film berbasis dua algoritma pada The Movies Dataset (45.466 metadata film & 100.004 log rating dari 671 pengguna): pendekatan Content-Based Filtering (TF-IDF + Cosine Similarity) untuk mengatasi cold-start item baru, serta Collaborative Filtering berbasis deep learning RecommenderNet (Keras/TensorFlow).',
      contributions: [
        'Membersihkan anomali ID dan duplikasi pada movies_metadata.csv (30 ID duplikat dihapus), lalu menyinkronkan rating dengan metadata valid (671 pengguna, 2.800 film unik, split 80:20).',
        'Membangun CBF menggunakan parsing genre JSON, sampel 10.000 film (matriks TF-IDF 10.000 × 22), dan Cosine Similarity — mencapai Precision@5 = 100.00% pada uji Toy Story.',
        'Merancang dan melatih arsitektur RecommenderNet (embedding 50 dimensi, regularisasi L2 1e-6, bias layer, sigmoid, Adam lr=0.001) selama 15 epoch dengan Final Train RMSE 0.1985 dan Validation RMSE 0.2118.',
      ],
      tags: ['Python', 'TensorFlow / Keras', 'Scikit-learn', 'TF-IDF', 'RecommenderNet', 'Pandas'],
      hasRecsysDemo: true,
      downloadFile: { label: 'Download Notebook (.ipynb) ↓', url: 'projects/movie-recommender-hybrid.ipynb', name: 'movie-recommender-hybrid.ipynb' },
      repoUrl: 'https://github.com/Riskiy890/movie-recommender-hybrid',
      codeSnippet: `class RecommenderNet(keras.Model):
    def __init__(self, num_users, num_movies, embedding_size=50, **kwargs):
        super().__init__(**kwargs)
        self.user_embedding = layers.Embedding(
            num_users, embedding_size,
            embeddings_initializer='he_normal',
            embeddings_regularizer=keras.regularizers.l2(1e-6)
        )
        self.user_bias = layers.Embedding(num_users, 1)
        self.movie_embedding = layers.Embedding(
            num_movies, embedding_size,
            embeddings_initializer='he_normal',
            embeddings_regularizer=keras.regularizers.l2(1e-6)
        )
        self.movie_bias = layers.Embedding(num_movies, 1)

    def call(self, inputs):
        u = self.user_embedding(inputs[:, 0])
        m = self.movie_embedding(inputs[:, 1])
        x = tf.tensordot(u, m, 2) + self.user_bias(inputs[:, 0]) + self.movie_bias(inputs[:, 1])
        return tf.nn.sigmoid(x)`,
    },
    {
      id: 'prediksi-asuransi',
      date: 'Machine Learning · Regresi Tabular',
      title: 'Prediksi Biaya Asuransi Medis',
      subtitle: 'Random Forest vs Gradient Boosting Tuned (GridSearchCV 5-Fold)',
      role: 'Data Scientist / ML Developer',
      achievement: 'R² Score 0.9018 · RMSE $4.247,02',
      overview:
        'Pengembangan model regresi untuk mengestimasi tagihan biaya medis (insurance.csv: 1.338 baris awal, 1 duplikat dihapus menjadi 1.337 baris bersih) berdasarkan usia, BMI, jumlah anak, status merokok, jenis kelamin, dan wilayah. Dilengkapi EDA mendalam (distribusi, boxplot, scatter interaksi BMI × smoker) dan pipeline preprocessing anti-leakage.',
      contributions: [
        'Membangun preprocessing dengan ColumnTransformer (StandardScaler untuk fitur numerik dan OneHotEncoder drop="first" untuk kategorikal) pada split 80/20 (1.069 latih / 268 uji).',
        'Melatih baseline Random Forest dan Gradient Boosting, lalu melakukan optimasi 5-Fold GridSearchCV (best params: learning_rate=0.03, n_estimators=150, max_depth=3, min_samples_split=5, subsample=0.8).',
        'Mencapai performa terbaik dengan Gradient Boosting (Tuned) — R² Score 0.9018 dan RMSE $4.247,02 pada data uji, dengan smoker_yes, bmi, dan age sebagai fitur terpenting.',
      ],
      tags: ['Python', 'Scikit-learn', 'Gradient Boosting', 'Random Forest', 'GridSearchCV', 'Seaborn'],
      externalLinks: [
        { label: 'Buka Notebook Colab ↗', url: 'https://colab.research.google.com/drive/1nUpAym4sSTjVFoRcwwoaNJfWUAgi0_BB' },
      ],
      downloadFile: { label: 'Download Script (.py) ↓', url: 'projects/medical-insurance-regression.py', name: 'medical-insurance-regression.py' },
      repoUrl: 'https://github.com/Riskiy890/medical-insurance-regression',
    },
    {
      id: 'umkmassist',
      date: 'Februari 2026 – September 2026',
      title: 'UMKMAssist',
      subtitle: 'Finalis Hackathon DIGDAYA Bank Indonesia',
      role: 'Concept & Solution Development',
      achievement: '80 Tim Finalis Nasional',
      overview:
        'UMKMAssist dikembangkan sebagai solusi digital untuk membantu pelaku UMKM melakukan digitalisasi dan mendorong pertumbuhan usaha secara lebih terstruktur dalam ajang Hackathon DIGDAYA Bank Indonesia.',
      contributions: [
        'Berkontribusi dalam merumuskan konsep produk dan pemetaan masalah digitalisasi UMKM.',
        'Ikut merancang fitur utama serta alur penggunaan agar praktis bagi pelaku usaha.',
        'Menyusun pendekatan solusi berbasis teknologi hingga berhasil lolos sebagai salah satu dari 80 tim finalis.',
      ],
      tags: ['Digitalisasi UMKM', 'Perencanaan Produk', 'Pengembangan Fitur', 'Hackathon DIGDAYA BI'],
    },
    {
      id: 'dass21',
      date: 'September 2026 – Oktober 2026',
      title: 'MindScore — Website Skrining Kesehatan Mental',
      subtitle: 'Diagnosa & Auto-Scoring Berbasis Instrumen DASS-21',
      role: 'Web Developer / Project Developer',
      achievement: 'Live Demo · Perhitungan Skor Otomatis DASS-21',
      overview:
        'MindScore adalah website skrining mandiri yang mengadaptasi instrumen DASS-21 (Depression Anxiety Stress Scales) untuk membantu pengguna mengenali indikator tingkat depresi, kecemasan, dan stres secara informatif.',
      contributions: [
        'Mengimplementasikan sistem pengolahan jawaban kuesioner dan perhitungan skor otomatis sesuai kaidah instrumen DASS-21.',
        'Merancang antarmuka website yang tenang, informatif, interaktif, dan mudah dipahami pengguna.',
        'Mengelola pengerjaan proyek dari tahap perencanaan alur hingga implementasi antarmuka dan deployment ke domain publik mindcare.kiyri.my.id.',
      ],
      tags: ['Web Development', 'Instrumen DASS-21', 'Auto-Scoring', 'Desain Antarmuka'],
      externalLinks: [
        { label: 'Buka MindScore (Live) ↗', url: 'https://mindcare.kiyri.my.id/' },
      ],
      hasDassSim: true,
    },
    {
      id: 'susukurma',
      date: 'Agustus 2025 – April 2026',
      title: 'Pengelolaan Data Penjualan Susu Kurma',
      subtitle: 'Data Entry & Sales Administration',
      role: 'Data Entry & Sales Administration',
      achievement: 'Rekapitulasi & Validasi Terstruktur',
      overview:
        'Pengelolaan administrasi dan pencatatan transaksi penjualan susu kurma secara konsisten guna menghasilkan laporan penjualan yang akurat dan mudah dipantau.',
      contributions: [
        'Melakukan input dan pencatatan data transaksi penjualan secara rutin menggunakan Microsoft Excel.',
        'Menyusun serta memperbarui rekapitulasi penjualan dalam format yang terstruktur dan sistematis.',
        'Memeriksa keakuratan setiap entri transaksi untuk mendukung pemantauan dan pelaporan usaha.',
      ],
      tags: ['Microsoft Excel', 'Validasi Transaksi', 'Rekapitulasi Data', 'Pelaporan Penjualan'],
    },
  ];

  // Ambang batas skor standar DASS-21 (dikalikan 2 sesuai pedoman Lovibond & Lovibond)
  const DASS_TIERS = {
    depresi: {
      label: 'Depresi',
      ranges: [
        { max: 9, name: 'Normal', desc: 'Skor dalam rentang normal (0–9).' },
        { max: 13, name: 'Ringan', desc: 'Indikasi gejala tingkat ringan (10–13).' },
        { max: 20, name: 'Sedang', desc: 'Indikasi gejala tingkat sedang (14–20).' },
        { max: 27, name: 'Berat', desc: 'Indikasi gejala tingkat berat (21–27).' },
        { max: 42, name: 'Sangat Berat', desc: 'Indikasi gejala tingkat sangat berat (28+).' },
      ],
    },
    kecemasan: {
      label: 'Kecemasan',
      ranges: [
        { max: 7, name: 'Normal', desc: 'Skor dalam rentang normal (0–7).' },
        { max: 9, name: 'Ringan', desc: 'Indikasi gejala tingkat ringan (8–9).' },
        { max: 14, name: 'Sedang', desc: 'Indikasi gejala tingkat sedang (10–14).' },
        { max: 19, name: 'Berat', desc: 'Indikasi gejala tingkat berat (15–19).' },
        { max: 42, name: 'Sangat Berat', desc: 'Indikasi gejala tingkat sangat berat (20+).' },
      ],
    },
    stres: {
      label: 'Stres',
      ranges: [
        { max: 14, name: 'Normal', desc: 'Skor dalam rentang normal (0–14).' },
        { max: 18, name: 'Ringan', desc: 'Indikasi gejala tingkat ringan (15–18).' },
        { max: 25, name: 'Sedang', desc: 'Indikasi gejala tingkat sedang (19–25).' },
        { max: 33, name: 'Berat', desc: 'Indikasi gejala tingkat berat (26–33).' },
        { max: 42, name: 'Sangat Berat', desc: 'Indikasi gejala tingkat sangat berat (34+).' },
      ],
    },
  };

  /* ------------------------------------------------------------------------
     Tahun Footer
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Tema Terang / Gelap
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
    });
  }

  /* ------------------------------------------------------------------------
     Header Scroll State & Scroll Spy Navigasi
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const navLinks = Array.from(document.querySelectorAll('.nav-desktop .nav-link'));
  const observedSections = navLinks
    .map(function (link) {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function updateHeaderOnScroll() {
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    }
  }
  updateHeaderOnScroll();
  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });

  if ('IntersectionObserver' in window && observedSections.length) {
    const spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const activeId = '#' + entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === activeId);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    observedSections.forEach(function (sec) {
      spy.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
     Menu Seluler
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  function setMobileMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.hidden = !open;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenu(false);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Animasi Reveal Saat Scroll
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    const revealObs = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    revealEls.forEach(function (el) {
      revealObs.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Filter Proyek + Carousel Geser Samping (Mouse Drag + Panah + Progress)
     ------------------------------------------------------------------------ */
  const projectFilterBtns = Array.from(document.querySelectorAll('[data-project-filter]'));
  const projectRows = Array.from(document.querySelectorAll('.project-row'));
  const projectsTrack = document.getElementById('projectsList');
  const carouselPrev = document.getElementById('carouselPrev');
  const carouselNext = document.getElementById('carouselNext');
  const carouselCounter = document.getElementById('carouselCounter');
  const carouselProgressBar = document.getElementById('carouselProgressBar');

  function getVisibleProjects() {
    return projectRows.filter(function (r) {
      return !r.classList.contains('is-hidden');
    });
  }

  function updateCarouselUI() {
    if (!projectsTrack) return;
    const visible = getVisibleProjects();
    const total = visible.length;
    const maxScroll = Math.max(0, projectsTrack.scrollWidth - projectsTrack.clientWidth);
    const currentScroll = Math.min(maxScroll, Math.max(0, projectsTrack.scrollLeft));

    if (carouselPrev) carouselPrev.disabled = currentScroll <= 4;
    if (carouselNext) carouselNext.disabled = maxScroll <= 4 || currentScroll >= maxScroll - 4;

    if (carouselCounter) {
      let activeIdx = 1;
      if (total > 0) {
        const firstVisible = visible[0];
        const trackGap = parseFloat(getComputedStyle(projectsTrack).columnGap || getComputedStyle(projectsTrack).gap || '24') || 24;
        const cardStep = firstVisible.getBoundingClientRect().width + trackGap;
        activeIdx = Math.min(total, Math.max(1, Math.round(currentScroll / cardStep) + 1));
      }
      carouselCounter.textContent =
        String(total ? activeIdx : 0).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
    }

    if (carouselProgressBar) {
      const ratio =
        projectsTrack.scrollWidth > 0
          ? Math.min(1, projectsTrack.clientWidth / projectsTrack.scrollWidth)
          : 1;
      const pct = Math.max(16, ratio * 100);
      const travel = maxScroll > 0 ? (currentScroll / maxScroll) * (100 - pct) : 0;
      carouselProgressBar.style.width = pct.toFixed(1) + '%';
      carouselProgressBar.style.transform =
        'translateX(' + (pct < 100 ? (travel / pct) * 100 : 0).toFixed(1) + '%)';
    }
  }

  function scrollCarouselBy(direction) {
    if (!projectsTrack) return;
    const visible = getVisibleProjects();
    if (!visible.length) return;
    const trackGap = parseFloat(getComputedStyle(projectsTrack).columnGap || getComputedStyle(projectsTrack).gap || '24') || 24;
    const step = visible[0].getBoundingClientRect().width + trackGap;
    projectsTrack.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  if (carouselPrev) {
    carouselPrev.addEventListener('click', function () {
      scrollCarouselBy(-1);
    });
  }
  if (carouselNext) {
    carouselNext.addEventListener('click', function () {
      scrollCarouselBy(1);
    });
  }

  if (projectsTrack) {
    projectsTrack.addEventListener('scroll', updateCarouselUI, { passive: true });
    window.addEventListener('resize', updateCarouselUI);

    // Drag-to-scroll halus dengan mouse (tanpa mengganggu klik tombol/tautan)
    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    let moved = false;

    projectsTrack.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      if (e.target.closest('a, button')) return;
      isDown = true;
      moved = false;
      startX = e.pageX;
      startScroll = projectsTrack.scrollLeft;
      projectsTrack.classList.add('is-dragging');
    });

    window.addEventListener('mousemove', function (e) {
      if (!isDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 4) moved = true;
      projectsTrack.scrollLeft = startScroll - dx;
    });

    window.addEventListener('mouseup', function () {
      if (!isDown) return;
      isDown = false;
      projectsTrack.classList.remove('is-dragging');
      if (moved) {
        updateCarouselUI();
      }
    });

    projectsTrack.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') {
        scrollCarouselBy(1);
      } else if (e.key === 'ArrowLeft') {
        scrollCarouselBy(-1);
      }
    });
  }

  projectFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-project-filter');
      projectFilterBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      projectRows.forEach(function (row) {
        const match = filter === 'all' || row.getAttribute('data-category') === filter;
        row.classList.toggle('is-hidden', !match);
        if (match) row.classList.add('is-visible');
      });
      if (projectsTrack) {
        projectsTrack.scrollTo({ left: 0, behavior: 'smooth' });
      }
      requestAnimationFrame(updateCarouselUI);
    });
  });

  updateCarouselUI();

  /* ------------------------------------------------------------------------
     Filter Perjalanan (Pengalaman / Pendidikan)
     ------------------------------------------------------------------------ */
  const timelineBtns = Array.from(document.querySelectorAll('[data-timeline-filter]'));
  const timelineItems = Array.from(document.querySelectorAll('.timeline-item'));

  timelineBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-timeline-filter');
      timelineBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      timelineItems.forEach(function (item) {
        const match = filter === 'semua' || item.getAttribute('data-kind') === filter;
        item.classList.toggle('is-hidden', !match);
        if (match) item.classList.add('is-visible');
      });
    });
  });

  /* ------------------------------------------------------------------------
     Filter Sertifikasi
     ------------------------------------------------------------------------ */
  const certFilterBtns = Array.from(document.querySelectorAll('[data-cert-filter]'));
  const certRows = Array.from(document.querySelectorAll('#certLedger .cert-row[data-issuer]'));

  certFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-cert-filter');
      certFilterBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      let visibleIndex = 1;
      certRows.forEach(function (row) {
        const match = filter === 'all' || row.getAttribute('data-issuer') === filter;
        row.classList.toggle('is-hidden', !match);
        if (match) {
          const idxEl = row.querySelector('.cert-idx');
          if (idxEl) idxEl.textContent = String(visibleIndex).padStart(2, '0');
          visibleIndex += 1;
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     Modal Studi Kasus Proyek
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalDate = document.getElementById('modalDate');
  const modalBody = document.getElementById('modalBody');
  const modalCounter = document.getElementById('modalCounter');
  const modalClose = document.getElementById('modalClose');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');

  let activeProjectIndex = 0;
  let lastFocused = null;

  function renderDassSimulator(container) {
    const box = document.createElement('div');
    box.className = 'dass-sim-box';

    const label = document.createElement('p');
    label.className = 'modal-section-label';
    label.textContent = 'Simulasi Kategori Skor DASS-21';

    const controls = document.createElement('div');
    controls.className = 'dass-sim-controls';

    const sliderWrap = document.createElement('div');
    sliderWrap.className = 'dass-sim-slider-wrap';

    const slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '0';
    slider.max = '42';
    slider.step = '2';
    slider.value = '12';
    slider.setAttribute('aria-label', 'Pilih skor DASS-21');

    const scoreBadge = document.createElement('span');
    scoreBadge.className = 'mono-num';
    scoreBadge.style.fontWeight = '600';

    sliderWrap.appendChild(slider);
    sliderWrap.appendChild(scoreBadge);

    const output = document.createElement('div');
    output.className = 'dass-sim-output';

    const outRange = document.createElement('span');
    outRange.style.color = 'var(--ink-secondary)';

    const outTier = document.createElement('strong');
    outTier.className = 'dass-sim-tier';

    output.appendChild(outRange);
    output.appendChild(outTier);

    const note = document.createElement('p');
    note.className = 'dass-sim-note';
    note.textContent =
      'Ilustrasi klasifikasi skor standar DASS-21 (bukan alat diagnosis medis).';

    let currentSub = 'depresi';

    function updateOutput() {
      const score = Number(slider.value);
      const subData = DASS_TIERS[currentSub];
      const match = subData.ranges.find(function (r) {
        return score <= r.max;
      }) || subData.ranges[subData.ranges.length - 1];
      scoreBadge.textContent = 'Skor: ' + score;
      outRange.textContent = subData.label + ' — ' + match.desc;
      outTier.textContent = match.name;
    }

    Object.keys(DASS_TIERS).forEach(function (key) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'dass-sim-btn' + (key === currentSub ? ' is-active' : '');
      b.textContent = DASS_TIERS[key].label;
      b.addEventListener('click', function () {
        currentSub = key;
        controls.querySelectorAll('.dass-sim-btn').forEach(function (el) {
          el.classList.toggle('is-active', el === b);
        });
        updateOutput();
      });
      controls.appendChild(b);
    });

    slider.addEventListener('input', updateOutput);

    box.appendChild(label);
    box.appendChild(controls);
    box.appendChild(sliderWrap);
    box.appendChild(output);
    box.appendChild(note);
    container.appendChild(box);
    updateOutput();
  }

  // Output asli prediksi 30 hari Free Fire (29 Sep – 28 Okt 2024) dari notebook skripsi
  const FORECAST_DATA = {
    sarima: [
      1.77, 1.83, 1.43, 1.70, 1.65, 1.49, 1.56, 1.81, 1.24, 1.55,
      1.73, 1.60, 1.76, 1.83, 1.41, 1.67, 1.65, 1.50, 1.53, 1.78,
      1.25, 1.53, 1.75, 1.60, 1.75, 1.82, 1.40, 1.66, 1.64, 1.49,
    ],
    prophet: [
      1.14, 1.45, 1.26, 1.29, 1.28, 1.05, 1.34, 1.01, 1.32, 1.14,
      1.19, 1.22, 1.05, 1.42, 1.15, 1.54, 1.43, 1.55, 1.61, 1.40,
      1.66, 1.27, 1.57, 1.44, 1.61, 1.75, 1.59, 1.85, 1.42, 1.68,
    ],
  };

  function renderForecastSection(container, snippet) {
    // Tabel evaluasi asli
    const tblWrap = document.createElement('div');
    tblWrap.innerHTML =
      '<p class="modal-section-label">Hasil Evaluasi Model (Split 70/30)</p>' +
      '<table class="ml-table">' +
      '<thead><tr><th>Model</th><th>RMSE</th><th>MAE</th><th>Rata-rata 30 Hari (FF)</th></tr></thead>' +
      '<tbody>' +
      '<tr><td>SARIMA (1,1,1)×(1,1,1,12)</td><td class="mono-num is-best">0.9514</td><td class="mono-num">0.7347</td><td class="mono-num">1.61 (1.24–1.83)</td></tr>' +
      '<tr><td>Prophet (additive + monthly)</td><td class="mono-num">1.0679</td><td class="mono-num is-best">0.7054</td><td class="mono-num">1.39 (1.01–1.85)</td></tr>' +
      '</tbody></table>';
    container.appendChild(tblWrap);

    // Grafik SVG interaktif 30 hari Free Fire
    const box = document.createElement('div');
    box.className = 'forecast-box';

    const head = document.createElement('div');
    head.className = 'forecast-head';
    head.innerHTML = '<p class="modal-section-label" style="margin:0">Prediksi 30 Hari — Free Fire (29 Sep – 28 Okt 2024)</p>';

    const toggles = document.createElement('div');
    toggles.className = 'forecast-toggle';

    const modes = [
      { id: 'both', label: 'Keduanya' },
      { id: 'sarima', label: 'SARIMA' },
      { id: 'prophet', label: 'Prophet' },
    ];

    const svgNS = 'http://www.w3.org/2000/svg';
    const W = 580;
    const H = 190;
    const padL = 34;
    const padR = 14;
    const padT = 14;
    const padB = 26;
    const minY = 0.9;
    const maxY = 2.0;

    function xPos(i) {
      return padL + (i / 29) * (W - padL - padR);
    }
    function yPos(v) {
      return padT + (1 - (v - minY) / (maxY - minY)) * (H - padT - padB);
    }
    function makePoints(arr) {
      return arr.map(function (v, i) {
        return xPos(i).toFixed(1) + ',' + yPos(v).toFixed(1);
      }).join(' ');
    }

    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('class', 'forecast-svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Grafik perbandingan prediksi 30 hari Free Fire antara SARIMA dan Prophet');

    [1.0, 1.3, 1.6, 1.9].forEach(function (tick) {
      const y = yPos(tick).toFixed(1);
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', String(padL));
      line.setAttribute('x2', String(W - padR));
      line.setAttribute('y1', y);
      line.setAttribute('y2', y);
      line.setAttribute('stroke', 'var(--line)');
      line.setAttribute('stroke-width', '1');
      svg.appendChild(line);

      const txt = document.createElementNS(svgNS, 'text');
      txt.setAttribute('x', String(padL - 6));
      txt.setAttribute('y', String(Number(y) + 3.5));
      txt.setAttribute('text-anchor', 'end');
      txt.setAttribute('font-size', '10');
      txt.setAttribute('font-family', 'IBM Plex Mono, monospace');
      txt.setAttribute('fill', 'var(--ink-muted)');
      txt.textContent = tick.toFixed(1);
      svg.appendChild(txt);
    });

    [
      { i: 0, label: '29 Sep' },
      { i: 9, label: '8 Okt' },
      { i: 19, label: '18 Okt' },
      { i: 29, label: '28 Okt' },
    ].forEach(function (xl) {
      const txt = document.createElementNS(svgNS, 'text');
      txt.setAttribute('x', xPos(xl.i).toFixed(1));
      txt.setAttribute('y', String(H - 6));
      txt.setAttribute('text-anchor', xl.i === 0 ? 'start' : xl.i === 29 ? 'end' : 'middle');
      txt.setAttribute('font-size', '10');
      txt.setAttribute('font-family', 'IBM Plex Mono, monospace');
      txt.setAttribute('fill', 'var(--ink-muted)');
      txt.textContent = xl.label;
      svg.appendChild(txt);
    });

    const lineSarima = document.createElementNS(svgNS, 'polyline');
    lineSarima.setAttribute('fill', 'none');
    lineSarima.setAttribute('stroke', 'var(--accent)');
    lineSarima.setAttribute('stroke-width', '2.2');
    lineSarima.setAttribute('stroke-linejoin', 'round');
    lineSarima.setAttribute('points', makePoints(FORECAST_DATA.sarima));

    const lineProphet = document.createElementNS(svgNS, 'polyline');
    lineProphet.setAttribute('fill', 'none');
    lineProphet.setAttribute('stroke', 'var(--ink)');
    lineProphet.setAttribute('stroke-width', '2');
    lineProphet.setAttribute('stroke-dasharray', '5 4');
    lineProphet.setAttribute('stroke-linejoin', 'round');
    lineProphet.setAttribute('points', makePoints(FORECAST_DATA.prophet));

    svg.appendChild(lineProphet);
    svg.appendChild(lineSarima);

    modes.forEach(function (m) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'forecast-btn' + (m.id === 'both' ? ' is-active' : '');
      btn.textContent = m.label;
      btn.addEventListener('click', function () {
        toggles.querySelectorAll('.forecast-btn').forEach(function (el) {
          el.classList.toggle('is-active', el === btn);
        });
        lineSarima.style.opacity = m.id === 'prophet' ? '0.12' : '1';
        lineProphet.style.opacity = m.id === 'sarima' ? '0.12' : '1';
      });
      toggles.appendChild(btn);
    });

    const legend = document.createElement('div');
    legend.className = 'forecast-legend';
    legend.innerHTML =
      '<span><i class="legend-dot" style="background:var(--accent)"></i>SARIMA (rata-rata 1.61 transaksi/hari)</span>' +
      '<span><i class="legend-dot" style="border-top:2px dashed var(--ink);height:0"></i>Prophet (rata-rata 1.39 transaksi/hari)</span>';

    head.appendChild(toggles);
    box.appendChild(head);
    box.appendChild(svg);
    box.appendChild(legend);
    container.appendChild(box);

    // Cuplikan kode inti
    if (snippet) {
      const det = document.createElement('details');
      det.className = 'code-details';
      const sum = document.createElement('summary');
      sum.textContent = 'Lihat cuplikan kode model (SARIMAX & Prophet)';
      const pre = document.createElement('pre');
      pre.className = 'code-snippet';
      pre.textContent = snippet;
      det.appendChild(sum);
      det.appendChild(pre);
      container.appendChild(det);
    }
  }

  // Data asli kurva RMSE 15 epoch dari notebook rekomendasi_film (1).ipynb
  const RECSYS_RMSE = {
    train: [
      0.2561, 0.2220, 0.2131, 0.2081, 0.2051,
      0.2025, 0.2016, 0.2007, 0.2003, 0.2000,
      0.1998, 0.1976, 0.1986, 0.1982, 0.1985,
    ],
    val: [
      0.2288, 0.2482, 0.2278, 0.2296, 0.2230,
      0.2217, 0.2161, 0.2211, 0.2151, 0.2159,
      0.2161, 0.2135, 0.2143, 0.2169, 0.2118,
    ],
  };

  function renderRecsysSection(container, snippet) {
    const box = document.createElement('div');
    box.className = 'forecast-box';

    const head = document.createElement('div');
    head.className = 'forecast-head';
    head.innerHTML = '<p class="modal-section-label" style="margin:0">Evaluasi Dua Pendekatan</p>';

    const toggles = document.createElement('div');
    toggles.className = 'forecast-toggle';

    const panel = document.createElement('div');

    function showRmseChart() {
      panel.innerHTML = '';
      const svgNS = 'http://www.w3.org/2000/svg';
      const W = 580;
      const H = 190;
      const padL = 44;
      const padR = 14;
      const padT = 14;
      const padB = 26;
      const minY = 0.19;
      const maxY = 0.26;

      function xPos(i) {
        return padL + (i / 14) * (W - padL - padR);
      }
      function yPos(v) {
        return padT + (1 - (v - minY) / (maxY - minY)) * (H - padT - padB);
      }
      function makePoints(arr) {
        return arr.map(function (v, i) {
          return xPos(i).toFixed(1) + ',' + yPos(v).toFixed(1);
        }).join(' ');
      }

      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.setAttribute('class', 'forecast-svg');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', 'Kurva RMSE pelatihan dan validasi RecommenderNet selama 15 epoch');

      [0.20, 0.22, 0.24, 0.26].forEach(function (tick) {
        const y = yPos(tick).toFixed(1);
        const line = document.createElementNS(svgNS, 'line');
        line.setAttribute('x1', String(padL));
        line.setAttribute('x2', String(W - padR));
        line.setAttribute('y1', y);
        line.setAttribute('y2', y);
        line.setAttribute('stroke', 'var(--line)');
        line.setAttribute('stroke-width', '1');
        svg.appendChild(line);

        const txt = document.createElementNS(svgNS, 'text');
        txt.setAttribute('x', String(padL - 6));
        txt.setAttribute('y', String(Number(y) + 3.5));
        txt.setAttribute('text-anchor', 'end');
        txt.setAttribute('font-size', '10');
        txt.setAttribute('font-family', 'IBM Plex Mono, monospace');
        txt.setAttribute('fill', 'var(--ink-muted)');
        txt.textContent = tick.toFixed(2);
        svg.appendChild(txt);
      });

      [0, 4, 9, 14].forEach(function (ep) {
        const txt = document.createElementNS(svgNS, 'text');
        txt.setAttribute('x', xPos(ep).toFixed(1));
        txt.setAttribute('y', String(H - 6));
        txt.setAttribute('text-anchor', ep === 0 ? 'start' : ep === 14 ? 'end' : 'middle');
        txt.setAttribute('font-size', '10');
        txt.setAttribute('font-family', 'IBM Plex Mono, monospace');
        txt.setAttribute('fill', 'var(--ink-muted)');
        txt.textContent = 'Epoch ' + (ep + 1);
        svg.appendChild(txt);
      });

      const lineVal = document.createElementNS(svgNS, 'polyline');
      lineVal.setAttribute('fill', 'none');
      lineVal.setAttribute('stroke', 'var(--accent)');
      lineVal.setAttribute('stroke-width', '2.2');
      lineVal.setAttribute('stroke-linejoin', 'round');
      lineVal.setAttribute('points', makePoints(RECSYS_RMSE.val));

      const lineTrain = document.createElementNS(svgNS, 'polyline');
      lineTrain.setAttribute('fill', 'none');
      lineTrain.setAttribute('stroke', 'var(--ink)');
      lineTrain.setAttribute('stroke-width', '2');
      lineTrain.setAttribute('stroke-dasharray', '5 4');
      lineTrain.setAttribute('stroke-linejoin', 'round');
      lineTrain.setAttribute('points', makePoints(RECSYS_RMSE.train));

      svg.appendChild(lineTrain);
      svg.appendChild(lineVal);
      panel.appendChild(svg);

      const legend = document.createElement('div');
      legend.className = 'forecast-legend';
      legend.innerHTML =
        '<span><i class="legend-dot" style="background:var(--accent)"></i>Validation RMSE (akhir: 0.2118)</span>' +
        '<span><i class="legend-dot" style="border-top:2px dashed var(--ink);height:0"></i>Train RMSE (akhir: 0.1985)</span>';
      panel.appendChild(legend);
    }

    function showSamples() {
      panel.innerHTML =
        '<p class="modal-section-label" style="margin-bottom:6px">CBF — Top-5 untuk "Toy Story" (Precision@5: 100.00%)</p>' +
        '<ul class="rec-sample-list" style="margin-bottom:14px">' +
        '<li><span>Oliver &amp; Company</span><span>Animation Comedy Family</span></li>' +
        '<li><span>A Close Shave</span><span>Family Animation Comedy</span></li>' +
        '<li><span>The Wrong Trousers</span><span>Animation Comedy Family</span></li>' +
        '<li><span>Meet the Deedles</span><span>Animation Comedy Family</span></li>' +
        '<li><span>The Great Mouse Detective</span><span>Comedy Animation Family</span></li>' +
        '</ul>' +
        '<p class="modal-section-label" style="margin-bottom:6px">CF (RecommenderNet) — Top-5 untuk User ID 23</p>' +
        '<ul class="rec-sample-list">' +
        '<li><span>While You Were Sleeping</span><span>Comedy Drama Romance</span></li>' +
        '<li><span>Flags of Our Fathers</span><span>War Drama History</span></li>' +
        '<li><span>Notes on a Scandal</span><span>Drama Romance</span></li>' +
        '<li><span>A Woman, a Gun and a Noodle Shop</span><span>Comedy Drama Thriller</span></li>' +
        '<li><span>Confession of a Child of the Century</span><span>Drama</span></li>' +
        '</ul>';
    }

    [
      { id: 'rmse', label: 'Kurva RMSE (15 Epoch)' },
      { id: 'samples', label: 'Contoh Top-5 Output' },
    ].forEach(function (tab, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'forecast-btn' + (idx === 0 ? ' is-active' : '');
      btn.textContent = tab.label;
      btn.addEventListener('click', function () {
        toggles.querySelectorAll('.forecast-btn').forEach(function (el) {
          el.classList.toggle('is-active', el === btn);
        });
        if (tab.id === 'rmse') showRmseChart();
        else showSamples();
      });
      toggles.appendChild(btn);
    });

    head.appendChild(toggles);
    box.appendChild(head);
    box.appendChild(panel);
    container.appendChild(box);
    showRmseChart();

    if (snippet) {
      const det = document.createElement('details');
      det.className = 'code-details';
      const sum = document.createElement('summary');
      sum.textContent = 'Lihat cuplikan arsitektur RecommenderNet (Keras)';
      const pre = document.createElement('pre');
      pre.className = 'code-snippet';
      pre.textContent = snippet;
      det.appendChild(sum);
      det.appendChild(pre);
      container.appendChild(det);
    }
  }

  function renderModal(index) {
    const p = PROJECTS[index];
    if (!p || !modal) return;
    activeProjectIndex = index;

    modalDate.textContent = p.date;
    modalTitle.textContent = p.title;
    modalSubtitle.textContent = p.subtitle;
    modalCounter.textContent = index + 1 + ' / ' + PROJECTS.length;

    modalBody.innerHTML = '';

    const kv = document.createElement('div');
    kv.className = 'modal-kv';
    kv.innerHTML =
      '<div><span>Peran</span><strong>' +
      p.role +
      '</strong></div><div><span>Pencapaian</span><strong>' +
      p.achievement +
      '</strong></div>';
    modalBody.appendChild(kv);

    const overviewWrap = document.createElement('div');
    overviewWrap.innerHTML =
      '<p class="modal-section-label">Ringkasan</p><p class="modal-text">' +
      p.overview +
      '</p>';
    modalBody.appendChild(overviewWrap);

    const contribWrap = document.createElement('div');
    const cLabel = document.createElement('p');
    cLabel.className = 'modal-section-label';
    cLabel.textContent = 'Kontribusi Utama';
    const cList = document.createElement('ul');
    cList.className = 'modal-list';
    p.contributions.forEach(function (item) {
      const li = document.createElement('li');
      li.textContent = item;
      cList.appendChild(li);
    });
    contribWrap.appendChild(cLabel);
    contribWrap.appendChild(cList);
    modalBody.appendChild(contribWrap);

    if (p.ragMeta) {
      const ragBox = document.createElement('div');
      ragBox.innerHTML =
        '<p class="modal-section-label">Korpus &amp; Ringkasan Evaluasi</p>' +
        '<table class="ml-table">' +
        '<thead><tr><th>Komponen</th><th>Konfigurasi / Hasil</th></tr></thead>' +
        '<tbody>' +
        '<tr><td>Dokumen Sumber</td><td>UU 6/2023 · PP 5/2021 · PP 35/2021 · PP 51/2023</td></tr>' +
        '<tr><td>Total Korpus</td><td class="mono-num">1.949 halaman → 3.242 chunks (1000/200)</td></tr>' +
        '<tr><td>Distribusi Kategori</td><td class="mono-num">UU: 2.001 chunks · PP: 1.241 chunks</td></tr>' +
        '<tr><td>Embedding &amp; Indeks</td><td class="mono-num">BAAI/bge-m3 (FAISS) + BM25Okapi + RRF</td></tr>' +
        '<tr><td>Evaluasi 10 Kueri</td><td class="mono-num">Avg 4.2 dok/kueri · 35.26 detik (Tesla T4)</td></tr>' +
        '</tbody></table>';
      modalBody.appendChild(ragBox);
    }

    if (p.loraMeta) {
      const loraBox = document.createElement('div');
      loraBox.innerHTML =
        '<p class="modal-section-label">Konfigurasi Pelatihan QLoRA</p>' +
        '<table class="ml-table">' +
        '<thead><tr><th>Parameter</th><th>Nilai</th></tr></thead>' +
        '<tbody>' +
        '<tr><td>Base Model</td><td class="mono-num">unsloth/llama-3.2-3b-instruct-unsloth-bnb-4bit</td></tr>' +
        '<tr><td>Dataset</td><td class="mono-num">alpaca-gpt4-indonesian (44.972 / 4.997)</td></tr>' +
        '<tr><td>LoRA Rank / Alpha</td><td class="mono-num">r=16 · alpha=16 · 7 target modules</td></tr>' +
        '<tr><td>Parameter Dilatih</td><td class="mono-num">24.313.856 / 3.237.063.680 (0.7511%)</td></tr>' +
        '<tr><td>Training Setup</td><td class="mono-num">800 steps · eff. batch 8 · lr 2e-4 · adamw_8bit</td></tr>' +
        '<tr><td>GPU</td><td class="mono-num">Tesla T4 (14.56 GB VRAM) · Unsloth 2026.7.3</td></tr>' +
        '</tbody></table>';
      modalBody.appendChild(loraBox);
    }

    if (p.hasForecastDemo) {
      renderForecastSection(modalBody, p.codeSnippet);
    }

    if (p.hasRecsysDemo) {
      renderRecsysSection(modalBody, p.codeSnippet);
    }

    if (p.hasDassSim) {
      renderDassSimulator(modalBody);
    }

    if (p.repoUrl || p.downloadFile || (p.externalLinks && p.externalLinks.length)) {
      const extWrap = document.createElement('div');
      extWrap.className = 'modal-ext-links';
      if (p.downloadFile) {
        const dl = document.createElement('a');
        dl.href = p.downloadFile.url;
        dl.setAttribute('download', p.downloadFile.name);
        dl.className = 'btn btn-primary btn-sm';
        dl.textContent = p.downloadFile.label;
        extWrap.appendChild(dl);
      }
      if (p.repoUrl) {
        const gh = document.createElement('a');
        gh.href = p.repoUrl;
        gh.target = '_blank';
        gh.rel = 'noopener noreferrer';
        gh.className = 'btn btn-secondary btn-sm';
        gh.textContent = 'Lihat di GitHub ↗';
        extWrap.appendChild(gh);
      }
      if (p.externalLinks && p.externalLinks.length) {
        p.externalLinks.forEach(function (lnk) {
          const a = document.createElement('a');
          a.href = lnk.url;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.className = 'btn btn-secondary btn-sm';
          a.textContent = lnk.label;
          extWrap.appendChild(a);
        });
      }
      modalBody.appendChild(extWrap);
    }

    const tagsWrap = document.createElement('ul');
    tagsWrap.className = 'project-tags';
    tagsWrap.style.margin = '0';
    p.tags.forEach(function (t) {
      const li = document.createElement('li');
      li.textContent = t;
      tagsWrap.appendChild(li);
    });
    modalBody.appendChild(tagsWrap);
  }

  function openModalById(id) {
    const idx = PROJECTS.findIndex(function (p) {
      return p.id === id;
    });
    if (idx === -1 || !modal) return;
    lastFocused = document.activeElement;
    renderModal(idx);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  document.querySelectorAll('.open-project').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModalById(btn.getAttribute('data-project-id'));
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }
  if (modalPrev) {
    modalPrev.addEventListener('click', function () {
      const nextIdx = (activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
      renderModal(nextIdx);
    });
  }
  if (modalNext) {
    modalNext.addEventListener('click', function () {
      const nextIdx = (activeProjectIndex + 1) % PROJECTS.length;
      renderModal(nextIdx);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      setMobileMenu(false);
    } else if (modal && !modal.hidden) {
      if (e.key === 'ArrowRight') {
        renderModal((activeProjectIndex + 1) % PROJECTS.length);
      } else if (e.key === 'ArrowLeft') {
        renderModal((activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length);
      }
    }
  });

  /* ------------------------------------------------------------------------
     Salin ke Clipboard + Toast Notifikasi
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2400);
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const text = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-copy-label') || 'Teks';
      if (!text) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(function () {
            showToast(label + ' disalin: ' + text);
          })
          .catch(function () {
            fallbackCopy(text, label);
          });
      } else {
        fallbackCopy(text, label);
      }
    });
  });

  function fallbackCopy(text, label) {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showToast(label + ' disalin: ' + text);
    } catch (e) {
      showToast('Gagal menyalin otomatis. Salin manual: ' + text);
    }
    document.body.removeChild(temp);
  }

  /* ------------------------------------------------------------------------
     Formulir Kontak Langsung (WhatsApp / Email)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formError = document.getElementById('formError');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const submitter = e.submitter;
      const channel = (submitter && submitter.getAttribute('data-channel')) || 'whatsapp';
      const name = (contactForm.senderName.value || '').trim();
      const topic = contactForm.senderTopic.value;
      const message = (contactForm.senderMessage.value || '').trim();

      if (!name || !message) {
        formError.textContent = 'Mohon lengkapi nama dan pesan terlebih dahulu.';
        formError.hidden = false;
        return;
      }

      formError.hidden = true;
      const composed =
        'Halo M Rizki,\n\nNama: ' + name + '\nTopik: ' + topic + '\n\n' + message;

      if (channel === 'email') {
        const subject = encodeURIComponent('[Portofolio] ' + topic + ' — ' + name);
        const body = encodeURIComponent(composed);
        window.location.href = 'mailto:mriskiy423@gmail.com?subject=' + subject + '&body=' + body;
        showToast('Membuka aplikasi email...');
      } else {
        const url = 'https://wa.me/628996630232?text=' + encodeURIComponent(composed);
        window.open(url, '_blank', 'noopener,noreferrer');
        showToast('Membuka WhatsApp...');
      }
    });
  }
})();
