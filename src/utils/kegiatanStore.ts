import type { Kegiatan, KategoriKegiatan, TautanCepat } from '../types/kegiatan';

const STORAGE_KEY = 'genre_diy_kegiatan_v3';
const ADMIN_KEY = 'genre_diy_admin_auth';
const FEATURED_NEWS_KEY = 'genre_diy_featured_news';
const QUICK_LINKS_KEY = 'genre_diy_quick_links';
const QUICK_LINKS_CHANGED_EVENT = 'genre:quick-links-changed';
const EXPLICIT_API_BASE_URL = import.meta.env.VITE_API_URL || (import.meta.env.MODE === 'deploy' ? '/api' : '');
let resolvedApiBaseUrl = EXPLICIT_API_BASE_URL;
let remoteProbePromise: Promise<boolean> | null = null;

async function isRemoteApiAvailable(): Promise<boolean> {
  if (resolvedApiBaseUrl) return true;
  if (import.meta.env.DEV) return false;
  if (!remoteProbePromise) {
    remoteProbePromise = (async () => {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 2500);
      try {
        const response = await fetch('/api/health', {
          method: 'GET',
          credentials: 'same-origin',
          signal: controller.signal,
        });
        const contentType = response.headers.get('content-type') || '';
        if (!response.ok || !contentType.includes('application/json')) return false;
        const data = await response.json().catch(() => null) as { status?: string } | null;
        if (data?.status === 'ok') {
          resolvedApiBaseUrl = '/api';
          return true;
        }
        return false;
      } catch {
        return false;
      } finally {
        window.clearTimeout(timeout);
      }
    })();
  }
  return remoteProbePromise;
}

async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');

  const baseUrl = resolvedApiBaseUrl || '/api';
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers,
    credentials: 'same-origin',
  });
  const result = await response.json().catch(() => null) as { error?: string } | T | null;
  if (!response.ok) {
    const message = result && typeof result === 'object' && 'error' in result
      ? result.error
      : `Permintaan gagal (${response.status}).`;
    throw new Error(message || `Permintaan gagal (${response.status}).`);
  }
  return result as T;
}

// ── Seed data ─────────────────────────────────────────────────────────────────
export const SEED_DATA: Kegiatan[] = [
  {
    id: 'keg-001',
    judul: 'Open Registration Pemilihan Duta Genre D.I. Yogyakarta 2027',
    slug: 'open-registration-duta-genre-diy-2027',
    ringkasan: 'Pemilihan Duta Genre DIY 2027 resmi dibuka mulai 25 November hingga 11 Desember 2026. Saatnya generasi muda DIY mengambil peran, menyuarakan inspirasi, dan memimpin perubahan.',
    konten: `## ✨ OPEN REGISTRATION DUTA GENRE DIY 2027 ✨

*It’s your time to shine! 🌟*

Pemilihan Duta Genre Daerah Istimewa Yogyakarta 2027 resmi dibuka! Saatnya generasi muda Daerah Istimewa Yogyakarta mengambil peran, menyuarakan inspirasi, dan menjadi bagian dari gerakan perubahan bagi remaja.

Kami mencari generasi muda yang siap bertumbuh, berproses, berkontribusi, serta menjadi representasi Generasi Berencana yang inspiratif, berintegritas, dan berdampak nyata bagi masyarakat.

> "Bukan sekadar tentang gelar, melainkan tentang perjalanan, pengabdian, dan keberanian untuk membawa perubahan."

### 📅 Linimasa Pendaftaran:
- **Periode Registrasi**: 25 November – 11 Desember 2026
- **Seleksi Berkas & Administrasi**: Desember 2026
- **Audisi & Pembekalan**: Awal 2027
- **Grand Final**: D.I. Yogyakarta

### Kriteria Calon Duta:
1. Remaja berdomisili atau menempuh pendidikan di Daerah Istimewa Yogyakarta.
2. Memiliki komitmen tinggi terhadap Triad KRR (Pernikahan Dini, Seks Pranikah, NAPZA).
3. Memiliki jiwa kepemimpinan, kepedulian sosial, dan komunikasi publik yang baik.

*Are you ready to take the stage and be the next Duta Genre DIY 2027? Saatnya melangkah, saatnya menginspirasi! 💫*`,
    tanggal: '2026-11-24',
    lokasi: 'D.I. Yogyakarta',
    kategori: 'Lomba',
    divisi: 'PSDM',
    gambarUtama: '/kegiatan/kegiatan-DgJh9WpkoSz.jpg',
    galeri: ['/kegiatan/kegiatan-DgJh9WpkoSz.jpg'],
    tags: ['DutaGenre2027', 'PemilihanDuta', 'AnomAdiwarna', 'ArtulaAdiwangsa', 'DIYIstimewaBerkarya'],
    penulis: 'Paguyuban Duta Genre DIY',
    diterbitkan: true,
    dibuatPada: '2026-11-24T10:00:00.000Z',
    diperbarui: '2026-11-24T10:00:00.000Z',
    jumlahViews: 412,
  },
  {
    id: 'keg-002',
    judul: 'Genreativity: Workshop Desain Grafis & Strategi Komunikasi Media Sosial',
    slug: 'genreativity-workshop-desain-grafis-medsos',
    ringkasan: 'Bidang Media dan Komunikasi Forum Genre DIY menyelenggarakan workshop Genreativity: Genre in Kreativity untuk mengasah keterampilan desain poster dan strategi branding digital organisasi.',
    konten: `## Keseruan Workshop Genreativity: Genre in Kreativity

Keseruan dan antusiasme terasa sepanjang kegiatan **Genreativity: Genre in Kreativity** yang diselenggarakan oleh Bidang Media dan Komunikasi Forum Genre D.I. Yogyakarta. Workshop desain grafis ini menjadi ruang belajar bareng untuk mengasah kemampuan visual dan strategi komunikasi digital agar konten edukasi remaja makin relevan dan menarik di media sosial.

### Sambutan & Narasumber:
- **Bapak Utomo Budi Santoso, S.Pd** (Perwakilan BKKBN DIY)
- **Kak Apt. Noer Ahmad Syafi'ai, S.Far** (Ketua Umum Forum Genre DIY)
- **Kak Wilyam Yazid Hamdi** – Pemaparan materi seputar branding dan strategi media sosial organisasi
- **Kak Dhea Amalia Nur Hidayah & Kak Nurul Ismawati** – Eksplorasi fitur Canva pro serta seni tipografi untuk konten visual

### Praktik Kolaboratif Peserta:
Tidak hanya teori, para peserta juga langsung praktik membuat poster secara berkelompok dengan berbagai mosi edukasi seputar kesehatan reproduksi, pencegahan kekerasan seksual, hingga perencanaan kehidupan berkeluarga. Terima kasih untuk seluruh peserta dan pihak yang telah menyukseskan kegiatan ini!`,
    tanggal: '2026-11-23',
    lokasi: 'Aula BKKBN DIY, Yogyakarta',
    kategori: 'Workshop',
    divisi: 'MEDKOM',
    gambarUtama: '/kegiatan/kegiatan-DgG7qJLkpl8.jpg',
    galeri: ['/kegiatan/kegiatan-DgG7qJLkpl8.jpg'],
    tags: ['Genreativity', 'DesainGrafis', 'MEDKOM', 'Canva', 'Branding', 'MediaSosial'],
    penulis: 'Bidang Media dan Komunikasi (MEDKOM)',
    diterbitkan: true,
    dibuatPada: '2026-11-23T11:00:00.000Z',
    diperbarui: '2026-11-23T11:00:00.000Z',
    jumlahViews: 326,
  },
  {
    id: 'keg-003',
    judul: 'Genre Expo: Hamemayu Jiwa di SMA Negeri 1 Kasihan Bantul',
    slug: 'genre-expo-hamemayu-jiwa-sman-1-kasihan',
    ringkasan: 'Ruang mengenali rasa, memahami diri, dan merawat jiwa melalui implementasi Modul Hamemayu Jiwa yang terintegrasi dengan nilai-nilai Sumbu Filosofi Yogyakarta.',
    konten: `## 🌿 DOKUMENTASI GENRE EXPO: HAMEMAYU JIWA 🌿

*Ruang untuk mengenali rasa, memahami diri, dan merawat jiwa. 💙*

Melalui **Genre Expo: Hamemayu Jiwa**, peserta diajak untuk mengekspresikan perasaan melalui *mood board* sebagai bentuk implementasi Modul Hamemayu Jiwa yang terintegrasi dengan nilai-nilai **Sumbu Filosofi Yogyakarta**.

### Menjaga Kesehatan Jiwa Remaja:
Lewat kegiatan interaktif ini, diharapkan remaja semakin berani mengenali emosinya, memahami dirinya, serta menyadari bahwa setiap perasaan layak untuk didengar dan dipahami. Sebab, menjaga kesehatan jiwa dimulai dari mengenali apa yang kita rasakan. 🫶🏻

📍 SMA Negeri 1 Kasihan, Bantul  
📅 20 November 2026`,
    tanggal: '2026-11-20',
    lokasi: 'SMA Negeri 1 Kasihan, Bantul',
    kategori: 'Sosial',
    divisi: 'P4M',
    gambarUtama: '/kegiatan/kegiatan-Df9jX3UkjbW.jpg',
    galeri: ['/kegiatan/kegiatan-Df9jX3UkjbW.jpg'],
    tags: ['HamemayuJiwa', 'GenreExpo', 'KesehatanMental', 'P4M', 'Bantul', 'SumbuFilosofi'],
    penulis: 'Divisi P4M',
    diterbitkan: true,
    dibuatPada: '2026-11-20T09:30:00.000Z',
    diperbarui: '2026-11-20T09:30:00.000Z',
    jumlahViews: 289,
  },
  {
    id: 'keg-004',
    judul: 'Penguatan PIK Remaja di Sekolah Rakyat SRMA 20 Sleman',
    slug: 'penguatan-pik-remaja-sekolah-rakyat-srma-20-sleman',
    ringkasan: 'Forum Genre DIY bersama Duta Genre DIY hadir di SRMA 20 Sleman dalam agenda pendampingan dan penguatan aktivitas kelembagaan PIK Remaja di Sekolah Rakyat.',
    konten: `## Penguatan PIK Remaja di Sekolah Rakyat SRMA 20 Sleman

Forum Genre DIY bersama Duta Genre DIY berkesempatan hadir di **SRMA 20 Sleman** dalam kegiatan *Penguatan PIK Remaja di Sekolah Rakyat*. Senang sekali rasanya bisa berbagi cerita, berdiskusi bareng, dan melihat langsung semangat rekan-rekan remaja di sana.

### Fokus Kolaborasi:
- Sharing session dan motivasi sebaya oleh Duta Genre DIY
- Optimalisasi peran konselor sebaya dan pendidik sebaya di sekolah
- Rencana aksi kolaboratif kegiatan remaja sehat dan terencana

Semoga obrolan hangat ini membangkitkan pergerakan PIK Remaja di sekolah agar semakin aktif, mandiri, dan berdampak positif bagi sesama siswa!`,
    tanggal: '2026-11-18',
    lokasi: 'SRMA 20 Sleman, D.I. Yogyakarta',
    kategori: 'Kunjungan',
    divisi: 'PSDM',
    gambarUtama: '/kegiatan/kegiatan-Df4YommkpCI.jpg',
    galeri: ['/kegiatan/kegiatan-Df4YommkpCI.jpg'],
    tags: ['PIKRemaja', 'SekolahRakyat', 'SRMA20Sleman', 'DutaGenre', 'PSDM'],
    penulis: 'Divisi PSDM',
    diterbitkan: true,
    dibuatPada: '2026-11-18T10:00:00.000Z',
    diperbarui: '2026-11-18T10:00:00.000Z',
    jumlahViews: 215,
  },
  {
    id: 'keg-005',
    judul: 'Pojok Rumah Rasa: Ruang Penerimaan & Ekspresi Emosi Remaja',
    slug: 'pojok-rumah-rasa-ruang-penerimaan-emosi',
    ringkasan: 'Setiap perasaan punya ruang untuk diterima. Melalui Pojok Rumah Rasa dan sudut Hamemayu Jiwa, pengunjung diajak mengenali suasana hati lewat sticky notes dan stiker emoji.',
    konten: `## 🌷 POJOK RUMAH RASA 🌷

*Setiap perasaan punya ruang untuk diterima, setiap cerita punya tempat untuk disampaikan. 🤍*

Melalui kegiatan **Pojok Rumah Rasa**, pengunjung diajak untuk sejenak mengenali dan mengekspresikan perasaan yang sedang dirasakan:
1. **Media Sticky Note**: Pada sudut Hamemayu Jiwa, pengunjung dapat menuangkan curahan hati maupun suasana hati hari ini.
2. **Stiker Emoji**: Pada Pojok Rumah Rasa, pengunjung merepresentasikan perasaannya dengan menempelkan stiker emoji sesuai suasana batin masing-masing.

> *Karena mengenali perasaan adalah langkah awal untuk memahami diri sendiri. Tidak apa-apa untuk merasa, tidak semua hal harus selalu baik-baik saja.*`,
    tanggal: '2026-11-17',
    lokasi: 'Yogyakarta',
    kategori: 'Sosial',
    divisi: 'P4M',
    gambarUtama: '/kegiatan/kegiatan-Df2ArwIEsP5.jpg',
    galeri: ['/kegiatan/kegiatan-Df2ArwIEsP5.jpg'],
    tags: ['HamemayuJiwa', 'PojokRumahRasa', 'KesehatanJiwa', 'P4M', 'AnomAdiwarna'],
    penulis: 'Divisi P4M',
    diterbitkan: true,
    dibuatPada: '2026-11-17T09:00:00.000Z',
    diperbarui: '2026-11-17T09:00:00.000Z',
    jumlahViews: 198,
  },
  {
    id: 'keg-006',
    judul: 'Rapat Koordinasi Kunjungan Delegasi Internasional: Study Visit Active Aging',
    slug: 'rakor-kunjungan-delegasi-internasional-active-aging',
    ringkasan: 'Forum Genre DIY mematangkan persiapan penyambutan tamu mancanegara dalam agenda Study Visit on Strengthening Active Aging and Resilient Social Protection System.',
    konten: `## Persiapan Menyambut Tamu Mancanegara di Yogyakarta

Mematangkan langkah untuk menyambut tamu mancanegara di Yogyakarta. Pada Selasa, 17 November 2026, **Forum Genre Indonesia Daerah Istimewa Yogyakarta** turut serta dalam **Rapat Koordinasi Persiapan Kunjungan Delegasi Internasional** untuk agenda *Study Visit on Strengthening Active Aging and Resilient Social Protection System*.

### Sinergi & Komitmen:
Pertemuan ini menjadi ruang diskusi strategis bersama para pemangku kepentingan guna memastikan seluruh rangkaian penyambutan serta kolaborasi berjalan optimal. Forum Genre DIY berkomitmen untuk terus berperan aktif dalam mendukung penguatan isu kelanjutusiaan dan sistem perlindungan sosial yang tangguh. Salam Genre!`,
    tanggal: '2026-11-17',
    lokasi: 'Perwakilan BKKBN D.I. Yogyakarta',
    kategori: 'Rapat',
    divisi: 'BPH',
    gambarUtama: '/kegiatan/kegiatan-Df11AJCErll.jpg',
    galeri: ['/kegiatan/kegiatan-Df11AJCErll.jpg'],
    tags: ['StudyVisit', 'ActiveAging', 'DelegasiInternasional', 'BPH', 'BKKBN', 'Yogyakarta'],
    penulis: 'Divisi BPH & Humas',
    diterbitkan: true,
    dibuatPada: '2026-11-17T11:00:00.000Z',
    diperbarui: '2026-11-17T11:00:00.000Z',
    jumlahViews: 176,
  },
];

// ── Store Operations ──────────────────────────────────────────────────────────

function getAllRaw(): Kegiatan[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // First time — seed the data
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
      return SEED_DATA;
    }
    const parsed = JSON.parse(raw) as Kegiatan[];
    // Auto-migrate if any item still has unsplash URL or old data
    if (parsed.some(item => item.gambarUtama && item.gambarUtama.includes('unsplash.com'))) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
      return SEED_DATA;
    }
    return parsed;
  } catch {
    return SEED_DATA;
  }
}

function save(data: Kegiatan[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/** Auto-publish any scheduled posts whose jadwalTerbit time has passed */
function autoPublishScheduled(): void {
  const all = getAllRaw();
  const now = new Date();
  let changed = false;
  all.forEach((k) => {
    if (!k.diterbitkan && k.jadwalTerbit) {
      const scheduledAt = new Date(k.jadwalTerbit);
      if (scheduledAt <= now) {
        k.diterbitkan = true;
        k.jadwalTerbit = null;
        k.diperbarui = now.toISOString();
        changed = true;
      }
    }
  });
  if (changed) save(all);
}

function getAllLocal(): Kegiatan[] {
  autoPublishScheduled();
  return getAllRaw();
}

function getPublishedLocal(): Kegiatan[] {
  autoPublishScheduled();
  return getAllRaw()
    .filter((k) => k.diterbitkan)
    .sort((a, b) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime());
}

function getByIdLocal(id: string): Kegiatan | undefined {
  return getAllLocal().find((k) => k.id === id);
}

function createLocal(data: Omit<Kegiatan, 'id' | 'dibuatPada' | 'diperbarui' | 'jumlahViews'>): Kegiatan {
  const all = getAllLocal();
  const now = new Date().toISOString();
  const newItem: Kegiatan = {
    ...data,
    id: `keg-${Date.now()}`,
    jadwalTerbit: data.jadwalTerbit ?? null,
    dibuatPada: now,
    diperbarui: now,
    jumlahViews: 0,
  };
  save([...all, newItem]);
  return newItem;
}

function updateLocal(id: string, data: Partial<Kegiatan>): Kegiatan | null {
  const all = getAllLocal();
  const idx = all.findIndex((k) => k.id === id);
  if (idx === -1) return null;
  all[idx] = { ...all[idx], ...data, diperbarui: new Date().toISOString() };
  save(all);
  return all[idx];
}

function removeLocal(id: string): boolean {
  const all = getAllLocal();
  const filtered = all.filter((k) => k.id !== id);
  if (filtered.length === all.length) return false;
  save(filtered);
  return true;
}

function incrementViewsLocal(id: string): void {
  const all = getAllLocal();
  const item = all.find((k) => k.id === id);
  if (item) {
    item.jumlahViews = (item.jumlahViews || 0) + 1;
    save(all);
  }
}

// ── Admin Auth ────────────────────────────────────────────────────────────────
const LOCAL_ADMIN_PASSWORD = import.meta.env.VITE_LOCAL_ADMIN_PASSWORD || '';

function loginLocal(password: string): boolean {
  if (!LOCAL_ADMIN_PASSWORD) {
    throw new Error('Backend API tidak aktif dan VITE_LOCAL_ADMIN_PASSWORD belum diatur pada environment.');
  }
  if (password === LOCAL_ADMIN_PASSWORD) {
    localStorage.setItem(ADMIN_KEY, 'true');
    return true;
  }
  return false;
}

function logoutLocal(): void {
  localStorage.removeItem(ADMIN_KEY);
}

function isLoggedInLocal(): boolean {
  return localStorage.getItem(ADMIN_KEY) === 'true';
}

function getFeaturedNewsIdLocal(): string | null {
  return localStorage.getItem(FEATURED_NEWS_KEY);
}

function setFeaturedNewsIdLocal(id: string | null): void {
  if (id) {
    localStorage.setItem(FEATURED_NEWS_KEY, id);
  } else {
    localStorage.removeItem(FEATURED_NEWS_KEY);
  }
}

function getQuickLinksLocal(): TautanCepat[] {
  const raw = localStorage.getItem(QUICK_LINKS_KEY);
  return raw ? JSON.parse(raw) as TautanCepat[] : [];
}

function saveQuickLinksLocal(links: TautanCepat[]): void {
  localStorage.setItem(QUICK_LINKS_KEY, JSON.stringify(links));
}

function createQuickLinkLocal(data: Omit<TautanCepat, 'id' | 'urutan'>): TautanCepat {
  const links = getQuickLinksLocal();
  const link = { ...data, id: `link-${Date.now()}`, urutan: links.length };
  saveQuickLinksLocal([...links, link]);
  return link;
}

function updateQuickLinkLocal(id: string, data: Pick<TautanCepat, 'label' | 'url'>): TautanCepat | null {
  const links = getQuickLinksLocal();
  const index = links.findIndex((link) => link.id === id);
  if (index < 0) return null;
  links[index] = { ...links[index], ...data };
  saveQuickLinksLocal(links);
  return links[index];
}

function removeQuickLinkLocal(id: string): boolean {
  const links = getQuickLinksLocal();
  const remaining = links.filter((link) => link.id !== id);
  if (remaining.length === links.length) return false;
  saveQuickLinksLocal(remaining.map((link, urutan) => ({ ...link, urutan })));
  return true;
}

function notifyQuickLinksChanged(): void {
  window.dispatchEvent(new Event(QUICK_LINKS_CHANGED_EVENT));
}

export const kegiatanStore = {
  async isRemoteMode(): Promise<boolean> {
    return isRemoteApiAvailable();
  },
  async getAll(): Promise<Kegiatan[]> {
    return (await isRemoteApiAvailable()) ? apiFetch('/admin/kegiatan') : getAllLocal();
  },
  async getPublished(): Promise<Kegiatan[]> {
    return (await isRemoteApiAvailable()) ? apiFetch('/kegiatan') : getPublishedLocal();
  },
  async getById(id: string): Promise<Kegiatan | undefined> {
    return (await isRemoteApiAvailable()) ? apiFetch(`/kegiatan/${encodeURIComponent(id)}`) : getByIdLocal(id);
  },
  async create(data: Omit<Kegiatan, 'id' | 'dibuatPada' | 'diperbarui' | 'jumlahViews'>): Promise<Kegiatan> {
    return (await isRemoteApiAvailable())
      ? apiFetch('/admin/kegiatan', { method: 'POST', body: JSON.stringify(data) })
      : createLocal(data);
  },
  async update(id: string, data: Partial<Kegiatan>): Promise<Kegiatan | null> {
    return (await isRemoteApiAvailable())
      ? apiFetch(`/admin/kegiatan/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(data) })
      : updateLocal(id, data);
  },
  async remove(id: string): Promise<boolean> {
    if (!(await isRemoteApiAvailable())) return removeLocal(id);
    await apiFetch(`/admin/kegiatan/${encodeURIComponent(id)}`, { method: 'DELETE' });
    return true;
  },
  async incrementViews(id: string): Promise<void> {
    if (await isRemoteApiAvailable()) {
      await apiFetch(`/kegiatan/${encodeURIComponent(id)}/views`, { method: 'POST' });
      return;
    }
    incrementViewsLocal(id);
  },
  async login(password: string): Promise<boolean> {
    if (!(await isRemoteApiAvailable())) return loginLocal(password);
    const baseUrl = resolvedApiBaseUrl || '/api';
    const response = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
      credentials: 'same-origin',
    });
    if (response.status === 401) return false;
    const result = await response.json().catch(() => null) as { error?: string } | null;
    if (!response.ok) throw new Error(result?.error || `Login gagal (${response.status}).`);
    return true;
  },
  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    if (!(await isRemoteApiAvailable())) {
      throw new Error('Ubah kata sandi database hanya tersedia saat terhubung ke backend API.');
    }
    await apiFetch('/admin/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  },
  async logout(): Promise<void> {
    if (await isRemoteApiAvailable()) {
      await apiFetch('/auth/logout', { method: 'POST' });
      return;
    }
    logoutLocal();
  },
  async isLoggedIn(): Promise<boolean> {
    return (await isRemoteApiAvailable()) ? apiFetch('/auth/session') : isLoggedInLocal();
  },
  async getFeaturedNewsId(): Promise<string | null> {
    if (!(await isRemoteApiAvailable())) return getFeaturedNewsIdLocal();
    const featured = await apiFetch<Kegiatan | null>('/featured');
    return featured?.id || null;
  },
  async getFeaturedNews(): Promise<Kegiatan | null> {
    if (await isRemoteApiAvailable()) return apiFetch('/featured');
    const id = getFeaturedNewsIdLocal();
    return id ? getPublishedLocal().find((item) => item.id === id) || null : null;
  },
  async setFeaturedNewsId(id: string | null): Promise<void> {
    if (await isRemoteApiAvailable()) {
      await apiFetch('/admin/featured', { method: 'PUT', body: JSON.stringify({ id }) });
      return;
    }
    setFeaturedNewsIdLocal(id);
  },
  async getQuickLinks(): Promise<TautanCepat[]> {
    if (await isRemoteApiAvailable()) return apiFetch('/quick-links');
    return getQuickLinksLocal().sort((a, b) => a.urutan - b.urutan);
  },
  async createQuickLink(data: Omit<TautanCepat, 'id' | 'urutan'>): Promise<TautanCepat> {
    const link = (await isRemoteApiAvailable())
      ? await apiFetch<TautanCepat>('/admin/quick-links', { method: 'POST', body: JSON.stringify(data) })
      : createQuickLinkLocal(data);
    notifyQuickLinksChanged();
    return link;
  },
  async updateQuickLink(id: string, data: Pick<TautanCepat, 'label' | 'url'>): Promise<TautanCepat | null> {
    const link = (await isRemoteApiAvailable())
      ? await apiFetch<TautanCepat>(`/admin/quick-links/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(data) })
      : updateQuickLinkLocal(id, data);
    notifyQuickLinksChanged();
    return link;
  },
  async removeQuickLink(id: string): Promise<boolean> {
    let removed: boolean;
    if (await isRemoteApiAvailable()) {
      await apiFetch(`/admin/quick-links/${encodeURIComponent(id)}`, { method: 'DELETE' });
      removed = true;
    } else {
      removed = removeQuickLinkLocal(id);
    }
    if (removed) notifyQuickLinksChanged();
    return removed;
  },
};
