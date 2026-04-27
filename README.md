# Aplikasi Tes Kepribadian MBTI

Aplikasi web interaktif untuk tes kepribadian MBTI yang dirancang dengan Ionic dan Angular. Aplikasi ini membantu pengguna menemukan dan memahami tipe kepribadian mereka berdasarkan teori Myers-Briggs.

## Fitur Utama

### 1. **Quiz Interaktif (16 Pertanyaan)**
   - 16 pertanyaan yang dirancang khusus untuk mengukur 4 dimensi MBTI
   - Interface yang user-friendly dan menarik
   - Progress bar untuk menunjukkan kemajuan quiz
   - Jawaban berbasis pilihan A/B yang mudah dipahami

### 2. **Sistem Scoring Otomatis**
   - Scoring otomatis untuk 4 dimensi MBTI:
     - **E/I**: Extroversion vs Introversion
     - **S/N**: Sensing vs Intuition
     - **T/F**: Thinking vs Feeling
     - **J/P**: Judging vs Perceiving
   - Hasil akhir: kombinasi 4 huruf (e.g., INTJ, ENTP, ESFP)

### 3. **Hasil Kepribadian Terperinci**
   - **Deskripsi Tipe**: Penjelasan komprehensif tentang tipe kepribadian Anda
   - **Kekuatan Pribadi**: 5 kekuatan utama dari tipe kepribadian Anda
   - **Area Pengembangan**: Hal-hal yang perlu diperhatikan untuk pengembangan diri
   - **Karir yang Cocok**: Rekomendasi profesi/karir yang sesuai
   - **Tokoh Terkenal**: Contoh tokoh terkenal dengan tipe kepribadian yang sama

### 4. **16 Tipe Kepribadian MBTI Lengkap**
   - **INTJ** - The Architect
   - **INTP** - The Logician
   - **ENTJ** - The Commander
   - **ENTP** - The Debater
   - **INFJ** - The Advocate
   - **INFP** - The Mediator
   - **ENFJ** - The Protagonist
   - **ENFP** - The Campaigner
   - **ISTJ** - The Logistician
   - **ISFJ** - The Defender
   - **ESTJ** - The Executive
   - **ESFJ** - The Consul
   - **ISTP** - The Virtuoso
   - **ISFP** - The Adventurer
   - **ESTP** - The Entrepreneur
   - **ESFP** - The Entertainer

### 5. **Fitur Tambahan**
   - ✅ Sharing hasil tes ke media sosial
   - ✅ Reset quiz untuk tes ulang
   - ✅ Informasi dimensi MBTI dalam accordion interaktif
   - ✅ Responsif di desktop dan mobile
   - ✅ Animated transitions dan UI yang menarik

## Struktur Proyek

```
src/app/
├── models/
│   └── mbti.model.ts              # Models dan Interfaces
├── services/
│   └── mbti.service.ts            # Business logic & scoring
├── mbti-quiz/
│   ├── mbti-quiz.component.ts     # Quiz component
│   ├── mbti-quiz.component.html
│   ├── mbti-quiz.component.scss
│   ├── mbti-result.component.ts   # Result component
│   ├── mbti-result.component.html
│   ├── mbti-result.component.scss
│   └── mbti-quiz.module.ts        # Module
├── home/
│   ├── home.page.ts               # Landing page
│   ├── home.page.html
│   └── home.page.scss
└── app-routing.module.ts          # Routing configuration
```

## Durasi Quiz

- **Waktu Ideal**: 5-10 menit
- **Jumlah Pertanyaan**: 16 pertanyaan
- **Waktu per Pertanyaan**: 20-30 detik (rata-rata)

## Cara Kerja

### Flow Aplikasi

1. **Halaman Utama (Home)**
   - Menampilkan deskripsi aplikasi
   - Menampilkan fitur-fitur
   - Menampilkan 16 tipe MBTI
   - Penjelasan 4 dimensi MBTI
   - Tombol untuk memulai test

2. **Quiz Page**
   - Pertanyaan ditampilkan satu per satu
   - User memilih jawaban A atau B
   - Progress bar menunjukkan kemajuan
   - Sistem scoring berjalan di background

3. **Results Page**
   - Menampilkan tipe MBTI (4 huruf)
   - Deskripsi komprehensif
   - Kekuatan dan area pengembangan
   - Rekomendasi karir
   - Tokoh terkenal dengan tipe yang sama
   - Opsi untuk ulangi atau bagikan hasil

### Algoritma Scoring

Setiap pertanyaan memetakan ke salah satu dari 4 dimensi MBTI:
- Pilih A → tambah skor untuk huruf pertama (E, S, T, J)
- Pilih B → tambah skor untuk huruf kedua (I, N, F, P)

Hasil akhir ditentukan dari skor tertinggi di setiap dimensi.

## Teknologi yang Digunakan

- **Frontend Framework**: Angular 20
- **Mobile Framework**: Ionic 8
- **Styling**: SCSS
- **State Management**: RxJS
- **Compiler**: TypeScript
- **Package Manager**: npm

## Instalasi dan Menjalankan

### Prerequisites
- Node.js (v18 atau lebih tinggi)
- npm atau yarn
- Ionic CLI

### Langkah Instalasi

1. Clone repository
```bash
git clone <repository-url>
cd TestKepribadian
```

2. Install dependencies
```bash
npm install
```

3. Jalankan aplikasi
```bash
npm start
```

Aplikasi akan terbuka di `http://localhost:4200`

### Build untuk Production
```bash
npm run build
```

### Build untuk Capacitor (Mobile)
```bash
ionic capacitor add ios
ionic capacitor add android
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Menambah/Mengubah Pertanyaan

Edit file `src/app/services/mbti.service.ts` dan modifikasi array `questions`:

```typescript
private questions: MBTIQuestion[] = [
  {
    id: 1,
    question: 'Your question here?',
    dimension: 'EI',
    answerA: 'Answer A with dimension',
    answerB: 'Answer B with dimension'
  },
  // ...
];
```

### Mengubah Deskripsi Tipe

Edit file `src/app/models/mbti.model.ts` dan modifikasi `MBTI_DESCRIPTIONS`:

```typescript
export const MBTI_DESCRIPTIONS: Record<string, MBTIResult> = {
  INTJ: {
    type: 'INTJ',
    title: 'Custom Title',
    description: 'Custom description...',
    // ...
  },
  // ...
};
```

## Tips Penggunaan

1. **Jawab Jujur**: Jawab berdasarkan instink pertama Anda, bukan pilihan yang menurut Anda "benar"
2. **Ambil Waktu**: Jangan terburu-buru, baca pertanyaan dengan teliti
3. **Konteks**: Biasanya tes MBTI ditujukan di konteks pekerjaan/profesional
4. **Percaya Hasil**: Teori MBTI dirancang untuk memberikan insight yang akurat

## Disclaimer

Tes ini adalah untuk tujuan edukatif dan entertainment. Hasil MBTI mungkin berbeda jika dilakukan dalam kondisi atau waktu yang berbeda. Untuk hasil yang lebih akurat, sebaiknya melakukan tes resmi dari sumber terpercaya.

## Lisensi

MIT License - Bebas digunakan untuk keperluan pribadi maupun komersial.

## Kontribusi

Kontribusi dalam bentuk apapun (fitur baru, bug fix, dokumentasi) sangat diterima!

---

**Nikmati menemukan tipe kepribadian Anda! 🎯**
