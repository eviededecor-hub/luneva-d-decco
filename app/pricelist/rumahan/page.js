// Pricelist Only Dekorasi Rumahan 2027 — halaman khusus HP.
// Link ini hanya dikirim ke klien lewat WhatsApp, tidak dipasang di menu website.

const WA_NUMBER = "6282282942526";
const WA_TEXT = "Halo Lunéva, saya sudah melihat pricelist Only Dekorasi Rumahan 2027 dan ingin konsultasi.";
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}`;
const PDF_LINK = "/pricelist/only-dekorasi-rumahan-2027.pdf";
const IMG = "/pricelist/rumahan";

export const metadata = {
  title: "Pricelist Only Dekorasi Rumahan 2027 — Lunéva D Deco",
  description: "Pricelist Only Dekorasi Rumahan 2027 Lunéva D Deco.",
  robots: { index: false, follow: false },
};

const GOLD = "#c8a866";

const packages = [
  {
    name: "Paket Silver",
    price: "Rp 14 jt",
    bg: "#1f1412",
    img: "silver.jpg",
    groups: [
      ["Dekorasi", [
        "Pelaminan maks 6 m", "Taman pelaminan artifisial", "Standing flower 2", "Meja akad + kursi akad",
        "Gate pintu masuk", "Standing foto 1", "Meja tamu", "Lighting dekorasi standar",
      ]],
      ["Tenda & perlengkapan", [
        "Tenda 8 unit (2 unit party / hias)", "Kain backdrop sesuai jumlah unit", "Kursi 100 pcs + cover",
        "Panggung pelaminan",
      ]],
      ["Alat catering", [
        "Meja prasmanan + 1 set bowl", "Meja pondokan 1 set", "Piring, sendok, garpu 100 pcs",
      ]],
    ],
  },
  {
    name: "Paket Gold",
    price: "Rp 20 jt",
    bg: "#0e192d",
    img: "gold.jpg",
    groups: [
      ["Dekorasi", [
        "Pelaminan maks 8 m", "Taman pelaminan", "Kotak amplop", "Lantai karpet rumput",
        "Meja akad + 6 kursi akad (tiffany)", "Gazebo / pergola dengan standing flowers",
        "Dekorasi lorong penerimaan tamu", "Standing foto 2, standing lamp", "Lantai lorong karpet rumput",
        "Meja tamu", "Karpet full sesuai tenda", "Lighting dekorasi standar",
      ]],
      ["Tenda & perlengkapan", [
        "Tenda 12 unit (4 unit party / hias)", "Kain backdrop full sesuai jumlah unit", "Kursi 200 pcs + cover",
        "Panggung pelaminan", "Panggung musik 3 × 4 m", "Kipas blower 2 pcs",
      ]],
      ["Alat catering", [
        "Meja prasmanan + 1 set bowl", "Meja pondokan 2 set", "Meja VIP 3 set",
        "Piring, sendok, garpu 100 pcs", "Termos nasi",
      ]],
    ],
  },
  {
    name: "Paket Platinum",
    price: "Rp 26 jt",
    bg: "#09160d",
    img: "platinum.jpg",
    groups: [
      ["Dekorasi", [
        "Pelaminan maks 12 m", "Taman pelaminan hybrid fresh", "Kotak amplop", "Lantai mika blok 15 (putih)",
        "Meja akad + 6 kursi akad (tiffany / gold)", "Gazebo dengan standing flower",
        "Dekorasi lorong penerimaan tamu", "Standing foto 2, standing kaca, standing lamp",
        "Lantai lorong karpet rumput", "Meja tamu", "Karpet full sesuai tenda", "Lighting dekorasi standar",
      ]],
      ["Tenda & perlengkapan", [
        "Tenda 14 unit (4 unit party / hias, 10 unit serut)", "Kain backdrop full sesuai jumlah unit",
        "Kursi 200 pcs + cover", "Panggung pelaminan", "Panggung musik 3 × 6 m", "Kipas blower 4 pcs",
      ]],
      ["Alat catering", [
        "Meja prasmanan + 1 set bowl", "Meja pondokan 3 set", "Meja VIP 4 set",
        "Piring, sendok, garpu 200 pcs", "Termos nasi",
      ]],
    ],
  },
  {
    name: "Paket Diamond",
    price: "Rp 35 jt",
    bg: "#1f1412",
    img: "diamond.jpg",
    groups: [
      ["Dekorasi", [
        "Pelaminan maks 12 m", "Taman pelaminan hybrid fresh", "Kotak amplop",
        "Lantai mika blok 25 (putih) / karpet rumput", "Standing flower / standing lamp",
        "Meja akad + 6 kursi akad (tiffany / gold)", "Gazebo dengan standing hias + taman fresh",
        "Dekorasi gallery lorong penerimaan tamu", "Standing foto 2, standing kaca", "Lantai lorong rumput",
        "Meja tamu", "Karpet full sesuai tenda", "Lighting dekorasi standar, 2 beam + dry ice",
      ]],
      ["Tenda & perlengkapan", [
        "Tenda 17 unit (4 unit party / hias, 13 unit serut + layang)", "Kain backdrop full sesuai jumlah unit",
        "Kursi 200 pcs + cover", "Panggung pelaminan", "Panggung musik 3 × 6 m", "Kipas blower 6 pcs",
      ]],
      ["Alat catering", [
        "Meja prasmanan + 1 set bowl", "Meja pondokan 2 set", "Meja VIP 6 set",
        "Piring, sendok, garpu 200 pcs", "Termos nasi",
      ]],
    ],
  },
  {
    name: "Signature Rumahan",
    price: "mulai Rp 50 jt",
    bg: "#09160d",
    img: "signature.jpg",
    note: "Dirancang dari cerita kalian, sudah termasuk tenda, kursi dan alat catering",
    cta: "Jadwalkan konsultasi Signature",
    groups: [
      ["Dekorasi custom", [
        "Pelaminan custom hingga 12 m", "Taman pelaminan bunga segar dominan",
        "Instalasi bunga gantung di pelaminan atau area akad", "Gate masuk dan pergola jalan custom",
        "Lorong tamu dengan standing lilin / lampu", "Backdrop, meja dan kursi akad custom",
        "Lantai mika blok 25 atau sesuai konsep", "Photobooth custom dengan monogram pasangan",
        "Welcome sign nama pasangan", "Meja tamu dan kotak amplop dengan rangkaian bunga",
        "Desain lighting (beam, spot, warm light) + dry ice",
      ]],
      ["Tenda & perlengkapan", [
        "Tenda tanpa tiang final sesuai survei rumah", "Plafon tenda pelaminan dengan drapery dan lampu gantung",
        "Kursi + cover, panggung pelaminan, panggung musik, kipas blower",
      ]],
      ["Alat catering", ["Sama dengan paket Diamond"]],
      ["Layanan desain", [
        "Kuesioner cerita, konsultasi dan survei rumah", "Moodboard dan visual 3D, maksimal 2 kali revisi",
        "Stylist Lunéva di hari H", "Foto detail dekorasi setelah acara",
      ]],
    ],
  },
];

const tents = [
  { name: "Tenda Plafon Polos", text: "Plafon kain rata dengan rumbai di sepanjang rangka. Rapi dan bersih.", img: "tenda-polos.jpg", ilustrasi: true },
  { name: "Tenda Serut", text: "Plafon kain serut berlipit, kesan lebih lembut dan elegan.", img: "tenda-serut.jpg", ilustrasi: true },
  { name: "Tenda Serut + Layang-layang", text: "Serut ditambah kain layang-layang melengkung. Paling megah dan mewah.", img: "tenda-layang.jpg", ilustrasi: true },
];

const terms = [
  ["Booking", "Tanggal terkunci setelah DP diterima."],
  ["Only Dekorasi", "DP tanggal minimal 2 jt / 30%, pelunasan paling lambat H-7 sebelum acara."],
  ["Lunéva Signature", "Biaya desain konsep Rp 1 jt (dipotong dari DP), DP 30%, pelunasan paling lambat H-21. Booking minimal 3 bulan sebelum acara, maksimal 2 acara per bulan."],
  ["Harga", "Berlaku tahun 2027 sesuai venue. Venue di luar daftar, lokasi di luar Bandar Lampung atau pelaminan melebihi ukuran standar dihitung terpisah."],
  ["Perubahan desain", "Only Dekorasi memilih dari katalog; Signature maksimal 2 kali revisi konsep. Perubahan setelah H-14 dapat dikenakan biaya tambahan."],
  ["Pembatalan", "DP tidak dapat dikembalikan. Pembatalan setelah pelunasan dikenakan biaya sesuai bahan dan persiapan yang sudah berjalan."],
  ["Reschedule", "1 kali tanpa biaya, diajukan paling lambat H-30 dan tanggal baru masih tersedia."],
  ["Biaya venue", "Biaya dari venue (loading, listrik tambahan, vendor fee) menjadi tanggungan klien."],
  ["Pemasangan", "Pemasangan dan bongkar mengikuti jadwal venue."],
  ["Kerusakan", "Kerusakan atau kehilangan properti dekorasi oleh tamu atau pihak lain menjadi tanggung jawab klien."],
  ["Dokumentasi", "Foto dan video dekorasi dapat digunakan Lunéva untuk portofolio, kecuali klien meminta sebaliknya."],
];

const steps = [
  ["Ceritakan kisah kalian", "Isi kuesioner singkat tentang perjalanan, selera dan suasana yang kalian impikan."],
  ["Konsultasi & survei venue", "Sesi 60–90 menit bersama tim Lunéva, dilanjutkan survei dan pengukuran venue."],
  ["Moodboard & visual 3D", "Dalam 7–9 hari kami presentasikan konsep lengkap dengan dua opsi harga: konsep penuh dan versi efisien."],
  ["Revisi & kontrak", "Maksimal 2 kali revisi konsep. Setelah disetujui, harga final dikunci dalam kontrak."],
  ["Hari H", "Stylist Lunéva mendampingi dari pemasangan hingga acara, dan kalian menerima foto detail dekorasi setelahnya."],
];

function Logo({ className = "" }) {
  return <img src={`${IMG}/logo.png`} alt="Lunéva D Deco" className={className} />;
}

function WaButton({ label = "Konsultasi sekarang", className = "" }) {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center px-6 py-3.5 text-[13px] uppercase tracking-[0.22em] text-[#1f1412] ${className}`}
      style={{ background: GOLD }}
    >
      {label}
    </a>
  );
}

function Photo({ src, alt, className = "" }) {
  return <img src={`${IMG}/${src}`} alt={alt} loading="lazy" className={`w-full object-cover ${className}`} />;
}

export default function PricelistRumahanPage() {
  return (
    <main className="min-h-screen text-[#f5f1e3]" style={{ background: "#1f1412" }}>
      {/* Cover */}
      <section className="relative">
        <Photo src="cover.jpg" alt="Dekorasi pelaminan Lunéva" className="h-[62vh] md:h-[78vh]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#1f1412]" />
        <Logo className="absolute left-5 top-5 h-10 md:left-10 md:top-8 md:h-14" />
      </section>
      <section className="mx-auto max-w-2xl px-6 pb-14 text-center">
        <p className="font-script text-[64px] leading-none md:text-[96px]" style={{ color: GOLD }}>Pricelist</p>
        <p className="mt-3 text-[13px] uppercase tracking-[0.3em] text-[#f5f1e3]/80">Only Dekorasi Rumahan 2027</p>
        <p className="mt-8 font-serif text-[22px] italic">Crafted for your happiest day.</p>
        <p className="mt-5 text-[16px] leading-relaxed text-[#f5f1e3]/85">
          We are a small team of decorators and florists. Since our early days as Evie Decoration, we have worked
          the same way: we listen first, then design the pelaminan, the akad corner and every detail around the two of you.
        </p>
      </section>

      {/* Perkenalan */}
      <section className="px-6 py-16" style={{ background: "#0e192d" }}>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-serif text-[15px] italic" style={{ color: GOLD }}>Wedding & Event Decoration</p>
          <h2 className="mt-2 font-serif text-[34px]">Hai, kami Lunéva</h2>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <Photo src="intro-1.jpg" alt="Dekorasi Lunéva" className="aspect-[3/4]" />
            <Photo src="intro-2.jpg" alt="Dekorasi akad Lunéva" className="aspect-[3/4]" />
          </div>
          <p className="mt-8 font-serif text-[18px] italic leading-relaxed text-[#f5f1e3]/90">
            “Setiap cinta menyimpan kisahnya sendiri. Kami condongkan hati untuk mendengar terlebih dahulu, sebelum
            merangkai pelaminan, ruang akad, dan tiap sentuhan detail di sekitar kalian berdua—supaya saat hari
            istimewa itu tiba, segalanya terasa utuh sebagai milik kalian.”
          </p>
        </div>
      </section>

      {/* Daftar isi cepat */}
      <nav className="sticky top-0 z-20 overflow-x-auto border-b border-white/10 bg-[#1f1412]/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl gap-5 whitespace-nowrap px-6 py-3 text-[13px] uppercase tracking-[0.18em]">
          {packages.map((p, i) => (
            <a key={p.name} href={`#paket-${i}`} className="text-[#f5f1e3]/80 hover:text-white">
              {p.name.replace("Paket ", "")}
            </a>
          ))}
          <a href="#tenda" className="text-[#f5f1e3]/80">Tenda</a>
          <a href="#syarat" className="text-[#f5f1e3]/80">Syarat</a>
        </div>
      </nav>

      {/* Paket */}
      {packages.map((p, i) => (
        <section key={p.name} id={`paket-${i}`} className="scroll-mt-12 px-6 py-14" style={{ background: p.bg }}>
          <div className="mx-auto max-w-3xl md:grid md:grid-cols-[1fr_320px] md:gap-10">
            <div>
              <h2 className="font-serif text-[32px] leading-tight">{p.name}</h2>
              <p className="mt-1 font-serif text-[28px]" style={{ color: GOLD }}>{p.price}</p>
              <p className="mt-2 font-serif text-[15px] italic" style={{ color: GOLD }}>
                {p.note || "Only Dekorasi rumahan, sudah termasuk tenda, kursi dan alat catering"}
              </p>
              <Photo src={p.img} alt={p.name} className="mt-6 aspect-[4/5] md:hidden" />
              {p.groups.map(([title, items]) => (
                <div key={title} className="mt-8">
                  <h3 className="text-[13px] uppercase tracking-[0.24em]" style={{ color: GOLD }}>{title}</h3>
                  <ul className="mt-3 space-y-2 text-[16px] leading-snug text-[#f5f1e3]/90">
                    {items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span className="mt-[2px] shrink-0" style={{ color: GOLD }}>–</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <WaButton label={p.cta} className="mt-10 w-full md:w-auto" />
            </div>
            <Photo src={p.img} alt={p.name} className="hidden aspect-[4/5] md:block" />
          </div>
        </section>
      ))}

      {/* Jenis tenda */}
      <section id="tenda" className="scroll-mt-12 px-6 py-14" style={{ background: "#0e192d" }}>
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-[32px]">Jenis Tenda</h2>
          <div className="mt-8 space-y-10">
            {tents.map((t) => (
              <div key={t.name}>
                <Photo src={t.img} alt={t.name} className="aspect-[4/3]" />
                <h3 className="mt-4 text-[14px] uppercase tracking-[0.2em]" style={{ color: GOLD }}>
                  {t.name}{t.ilustrasi ? "*" : ""}
                </h3>
                <p className="mt-2 text-[16px] text-[#f5f1e3]/90">{t.text}</p>
              </div>
            ))}
            <div>
              <Photo src="tenda-tanpa-tiang.jpg" alt="Tenda tanpa tiang tengah, hasil jadi" className="aspect-[4/3]" />
              <div className="mt-3 grid grid-cols-2 gap-3">
                <figure>
                  <Photo src="tenda-sebelum.jpg" alt="Struktur tenda tanpa tiang tengah sebelum dihias" className="aspect-square" />
                  <figcaption className="mt-1 text-[13px] text-[#f5f1e3]/70">Sebelum dihias</figcaption>
                </figure>
                <figure>
                  <Photo src="tenda-putih.jpg" alt="Tenda tanpa tiang tengah dengan plafon kain putih" className="aspect-square" />
                  <figcaption className="mt-1 text-[13px] text-[#f5f1e3]/70">Hasil jadi</figcaption>
                </figure>
              </div>
              <h3 className="mt-4 text-[14px] uppercase tracking-[0.2em]" style={{ color: GOLD }}>Tenda Tanpa Tiang Tengah</h3>
              <p className="mt-2 text-[16px] text-[#f5f1e3]/90">Ruang lega tanpa tiang, bebas ditata untuk pelaminan dan dekor besar.</p>
            </div>
            <p className="text-[13px] italic" style={{ color: GOLD }}>*Foto tenda plafon polos, serut, dan serut + layang-layang adalah ilustrasi.</p>
          </div>
        </div>
      </section>

      {/* Cara kerja Signature */}
      <section className="px-6 py-14" style={{ background: "#09160d" }}>
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-[30px]">Cara Kerja Lunéva Signature</h2>
          <p className="mt-2 font-serif text-[15px] italic" style={{ color: GOLD }}>
            Dekorasi yang dirancang dari cerita kalian, bukan dipilih dari katalog.
          </p>
          <Photo src="cara-kerja.jpg" alt="Dekorasi Lunéva Signature" className="mt-6 aspect-[4/3]" />
          <ol className="mt-8 space-y-6">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="font-serif text-[24px] leading-none" style={{ color: GOLD }}>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-serif text-[19px]">{t}</p>
                  <p className="mt-1 text-[16px] leading-snug text-[#f5f1e3]/85">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[15px] text-[#f5f1e3]/80">
            Biaya desain konsep Rp 1 jt, dipotong dari DP saat booking. Hanya 2 acara Signature per bulan, booking minimal 3 bulan sebelum acara.
          </p>
          <WaButton label="Jadwalkan konsultasi Signature" className="mt-8 w-full md:w-auto" />
        </div>
      </section>

      {/* Syarat & ketentuan */}
      <section id="syarat" className="scroll-mt-12 px-6 py-14" style={{ background: "#1f1412" }}>
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-[30px]">Syarat & Ketentuan</h2>
          <ol className="mt-6 space-y-4 text-[16px] leading-snug text-[#f5f1e3]/90">
            {terms.map(([t, d], i) => (
              <li key={t} className="flex gap-3">
                <span className="w-6 shrink-0" style={{ color: GOLD }}>{i + 1}.</span>
                <span><span className="font-medium text-[#f5f1e3]">{t}.</span> {d}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[14px] italic" style={{ color: GOLD }}>Berlaku untuk seluruh paket Lunéva D Deco 2027</p>
        </div>
      </section>

      {/* Penutup */}
      <section className="px-6 pb-28 pt-6 text-center" style={{ background: "#1f1412" }}>
        <Logo className="mx-auto h-12" />
        <p className="mt-4 font-serif text-[18px] italic">For your happy day plans!</p>
        <a href={PDF_LINK} className="mt-6 inline-block text-[14px] underline underline-offset-4 text-[#f5f1e3]/80">
          Unduh versi PDF
        </a>
      </section>

      {/* Tombol WA melayang */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed inset-x-4 bottom-4 z-30 flex items-center justify-center py-3.5 text-[13px] uppercase tracking-[0.22em] text-[#1f1412] shadow-lg md:inset-x-auto md:right-6 md:px-8"
        style={{ background: GOLD }}
      >
        Konsultasi via WhatsApp
      </a>
    </main>
  );
}
