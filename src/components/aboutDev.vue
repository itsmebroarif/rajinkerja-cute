<template>
  <div class="about container py-4">
    <div class="text-center mb-5">
      <span class="badge bg-primary text-white fw-bold px-3 py-2 rounded-pill mb-3">
        <i class="bi bi-code-slash me-1"></i> About the Developer
      </span>
      <h1 class="fw-extrabold mb-2">Auliya — Developer Produktif</h1>
      <p class="text-muted mx-auto mb-0" style="max-width: 620px;">
        Pembuat RajinKerja.id yang percaya bahwa kode terbaik lahir dari semangat, kopi, dan
        sedikit keberanian untuk terus belajar.
      </p>
    </div>

    <div class="row g-4 align-items-center justify-content-center">
      <!-- Profile Card -->
      <div class="col-lg-4 col-md-5">
        <div class="dev-card text-center h-100">
          <div class="avatar-gradient mx-auto mb-3 d-flex align-items-center justify-content-center shadow-lg">
            <span class="fw-extrabold text-white">A</span>
          </div>
          <h3 class="fw-extrabold mb-1">Auliya</h3>
          <p class="text-muted small fw-semibold mb-3">Founder & Full-Stack Developer</p>

          <div class="d-flex flex-wrap justify-content-center gap-2 mb-3">
            <span class="badge bg-primary-subtle text-primary border rounded-pill px-3 py-1 small fw-bold">Vue.js</span>
            <span class="badge bg-primary-subtle text-primary border rounded-pill px-3 py-1 small fw-bold">UI/UX</span>
            <span class="badge bg-primary-subtle text-primary border rounded-pill px-3 py-1 small fw-bold">Web App</span>
          </div>

          <a
            href="https://auliyaportfolio.vercel.app/#hero"
            target="_blank"
            rel="noopener"
            class="btn btn-primary btn-lg rounded-pill fw-bold w-100 d-flex align-items-center justify-content-center gap-2 shadow-sm"
          >
            <i class="bi bi-box-arrow-up-right"></i> Lihat Portofolio
          </a>
        </div>
      </div>

      <!-- Description Card -->
      <div class="col-lg-6 col-md-7">
        <div class="desc-card p-4 p-md-5">
          <h5 class="fw-extrabold mb-3 d-flex align-items-center gap-2">
            <i class="bi bi-lightning-charge-fill text-primary"></i> Semangat Coding 🔥
          </h5>
          <p class="mb-3" style="text-align: justify">
            Auliya adalah seorang developer yang lahir dari kecintaan terhadap <strong>teknologi</strong> dan
            <strong>produktivitas</strong>. Berbekal semangat coding yang tak pernah padam, ia membangun
            RajinKerja.id sebagai ruang kerja digital untuk mengatur tugas harian, proyek, keuangan, dan
            seluruh aktivitas kerja dalam satu tempat yang rapi dan menyenangkan.
          </p>
          <p class="mb-3" style="text-align: justify">
            Bagi Auliya, <em>"Setiap baris kode adalah langkah kecil menuju mimpi besar."</em> Ia percaya bahwa
            konsistensi kecil setiap hari — ditambah kopi hangat dan jeda sejenak — adalah resep rahasia untuk
            tetap produktif tanpa kehilangan semangat.
          </p>
          <p class="mb-4" style="text-align: justify">
            Di luar dunia IT, Auliya gemar mengeksplorasi desain, musik, dan berbagai hal kreatif. Mari
            jelajahi karyanya dan terus semangat berkarya! 🚀
          </p>

          <div class="d-flex flex-wrap gap-2">
            <a
              href="https://auliyaportfolio.vercel.app/#hero"
              target="_blank"
              rel="noopener"
              class="btn btn-outline-primary rounded-pill fw-semibold px-4"
            >
              <i class="bi bi-globe2 me-1"></i> auliyaportfolio.vercel.app
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener"
              class="btn btn-outline-secondary rounded-pill fw-semibold px-4"
            >
              <i class="bi bi-github me-1"></i> GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about {
  font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
}

.dev-card {
  background: linear-gradient(160deg, #ffffff 0%, #fdf2f8 100%);
  border: 1px solid var(--bs-primary-border-subtle, #fbcfe8);
  border-radius: 20px;
  padding: 32px 24px;
  box-shadow: 0 12px 32px rgba(236, 72, 153, 0.12);
}

.avatar-gradient {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ec4899 0%, #db2777 50%, #9d174d 100%);
  font-size: 48px;
  box-shadow: 0 10px 24px rgba(219, 39, 119, 0.35);
  border: 4px solid #ffffff;
}

.desc-card {
  background: linear-gradient(160deg, #ffffff 0%, #fdf2f8 100%);
  border: 1px solid var(--bs-primary-border-subtle, #fbcfe8);
  border-radius: 20px;
  box-shadow: 0 12px 32px rgba(236, 72, 153, 0.12);
  height: 100%;
}

@media (max-width: 576px) {
  .desc-card {
    padding: 24px !important;
  }
}
</style>
