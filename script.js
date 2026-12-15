/* =====================================================
   BOJONEGORO DATA CENTER
   JavaScript Utama (Data 2018-2023 + Civic Slate Charts)
   ===================================================== */


/* =====================================================
   1. DATABASE PENDUDUK (KABUPATEN BOJONEGORO)
   ===================================================== */

const dataPenduduk = [
    { tahun: 2018, laki: 666726, perempuan: 657609, jumlah: 1324335, penambahan: null, pertumbuhan: null },
    { tahun: 2019, laki: 670008, perempuan: 661366, jumlah: 1331374, penambahan: 7039, pertumbuhan: 0.53 },
    { tahun: 2020, laki: 673266, perempuan: 665834, jumlah: 1339100, penambahan: 7726, pertumbuhan: 0.58 },
    { tahun: 2021, laki: 673766, perempuan: 667493, jumlah: 1341259, penambahan: 2159, pertumbuhan: 0.16 },
    { tahun: 2022, laki: 677477, perempuan: 673173, jumlah: 1350650, penambahan: 9391, pertumbuhan: 0.70 },
    { tahun: 2023, laki: 684317, perempuan: 678741, jumlah: 1363058, penambahan: 12408, pertumbuhan: 0.92 }
];


/* =====================================================
   2. PALET GRAFIK (LIGHT & DARK)
   ===================================================== */

function getChartPalette() {
    const isDark = document.body.classList.contains("dark-mode");

    return {
        grid: isDark ? "#243247" : "#E2E8F0",
        label: isDark ? "#CBD5E1" : "#475569",
        value: isDark ? "#F8FAFC" : "#0F172A",
        line: isDark ? "#60A5FA" : "#2563EB",
        barPenambahan: isDark ? "#60A5FA" : "#2563EB",
        barPertumbuhan: isDark ? "#F59E0B" : "#D97706"
    };
}


/* =====================================================
   3. FUNGSI FORMAT ANGKA
   ===================================================== */

function formatAngka(angka) {
    if (angka === null || angka === undefined) {
        return "-";
    }

    return Number(angka).toLocaleString("id-ID");
}

function formatPersen(angka) {
    if (angka === null || angka === undefined) {
        return "-";
    }

    return Number(angka).toLocaleString("id-ID", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + "%";
}


/* =====================================================
   4. MENGAMBIL DATA TERBARU & TERLAMA
   ===================================================== */

function dataTerbaru() {
    return dataPenduduk[dataPenduduk.length - 1];
}

function dataTerlama() {
    return dataPenduduk[0];
}


/* =====================================================
   5. STATISTIK DASHBOARD
   ===================================================== */

function tampilkanStatistik() {
    const terbaru = dataTerbaru();
    const terlama = dataTerlama();

    const total = document.getElementById("totalPenduduk");
    const penambahan = document.getElementById("penambahanPenduduk");
    const pertumbuhan = document.getElementById("pertumbuhanPenduduk");

    if (total) {
        total.textContent = formatAngka(terbaru.jumlah);
    }

    if (penambahan) {
        penambahan.textContent = formatAngka(
            terbaru.jumlah - terlama.jumlah
        );
    }

    if (pertumbuhan) {
        const persenTahunan = terbaru.pertumbuhan ?? (
            ((terbaru.jumlah - terlama.jumlah) / terlama.jumlah) * 100
        );

        pertumbuhan.textContent = formatPersen(persenTahunan);
    }
}


/* =====================================================
   6. MEMBUAT TABEL PENDUDUK
   ===================================================== */

function tampilkanTabel(data = dataPenduduk) {
    const tabel = document.getElementById("tabelPenduduk");
    if (!tabel) return;

    const jumlahKolom = tabel.closest("table")?.querySelectorAll("thead th").length || 7;
    tabel.innerHTML = "";

    if (!Array.isArray(data) || data.length === 0) {
        tabel.innerHTML = `
            <tr>
                <td colspan="${jumlahKolom}" style="text-align:center;">
                    Data tidak ditemukan.
                </td>
            </tr>
        `;
        return;
    }

    data.forEach((item, index) => {
        const baris = document.createElement("tr");

        if (jumlahKolom >= 7) {
            baris.innerHTML = `
                <td>${index + 1}</td>
                <td>${item.tahun}</td>
                <td>${formatAngka(item.laki)}</td>
                <td>${formatAngka(item.perempuan)}</td>
                <td>${formatAngka(item.jumlah)}</td>
                <td>${formatAngka(item.penambahan)}</td>
                <td>${formatPersen(item.pertumbuhan)}</td>
            `;
        } else {
            baris.innerHTML = `
                <td>${item.tahun}</td>
                <td>${formatAngka(item.jumlah)}</td>
                <td>${formatAngka(item.penambahan)}</td>
                <td>${formatPersen(item.pertumbuhan)}</td>
            `;
        }

        tabel.appendChild(baris);
    });
}


/* =====================================================
   7. KONTROL PENCARIAN, FILTER DAN PENGURUTAN
   ===================================================== */

function aktifkanKontrolTabel() {
    const pencarian = document.getElementById("cariPenduduk");
    const filterTahun = document.getElementById("filterTahun");
    const pengurutan = document.getElementById("urutkanData");
    const jumlahData = document.getElementById("jumlahData");

    if (filterTahun) {
        const opsiAda = new Set(Array.from(filterTahun.options).map(o => o.value));
        if (!opsiAda.has("semua")) {
            const optSemua = document.createElement("option");
            optSemua.value = "semua";
            optSemua.textContent = "Semua Tahun";
            filterTahun.prepend(optSemua);
        }
        dataPenduduk.forEach(item => {
            const val = String(item.tahun);
            if (!opsiAda.has(val)) {
                const option = document.createElement("option");
                option.value = val;
                option.textContent = val;
                filterTahun.appendChild(option);
            }
        });
    }

    function prosesFilterTabel() {
        let hasil = [...dataPenduduk];

        if (pencarian && pencarian.value.trim() !== "") {
            const kata = pencarian.value.trim().toLowerCase();

            hasil = hasil.filter(item =>
                String(item.tahun).includes(kata) ||
                String(item.jumlah).includes(kata) ||
                String(item.laki ?? "").includes(kata) ||
                String(item.perempuan ?? "").includes(kata)
            );
        }

        if (filterTahun && filterTahun.value !== "" && filterTahun.value !== "semua") {
            hasil = hasil.filter(item =>
                String(item.tahun) === filterTahun.value
            );
        }

        if (pengurutan) {
            switch (pengurutan.value) {
                case "terbaru":
                case "turun":
                    hasil.sort((a, b) => b.tahun - a.tahun);
                    break;

                case "terlama":
                case "naik":
                    hasil.sort((a, b) => a.tahun - b.tahun);
                    break;

                case "tertinggi":
                case "jumlah":
                    hasil.sort((a, b) => b.jumlah - a.jumlah);
                    break;

                case "terendah":
                    hasil.sort((a, b) => a.jumlah - b.jumlah);
                    break;
            }
        }

        tampilkanTabel(hasil);

        if (jumlahData) {
            jumlahData.textContent = `Menampilkan ${hasil.length} dari ${dataPenduduk.length} tahun data.`;
        }
    }

    pencarian?.addEventListener("input", prosesFilterTabel);
    filterTahun?.addEventListener("change", prosesFilterTabel);
    pengurutan?.addEventListener("change", prosesFilterTabel);

    prosesFilterTabel();
}


/* =====================================================
   8. GRAFIK GARIS PENDUDUK
   ===================================================== */

function buatGrafik() {
    const canvas = document.getElementById("grafikPenduduk");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const nilai = dataPenduduk.map(item => item.jumlah);
    const label = dataPenduduk.map(item => item.tahun);

    gambarGrafikGaris(ctx, canvas, label, nilai);
}

function gambarGrafikGaris(ctx, canvas, label, nilai) {
    const palette = getChartPalette();
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth || 600;
    const height = canvas.clientHeight || 300;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const padding = {
        atas: 28,
        bawah: 40,
        kiri: 78,
        kanan: 24
    };

    const areaWidth = width - padding.kiri - padding.kanan;
    const areaHeight = height - padding.atas - padding.bawah;

    const min = Math.min(...nilai) - 5000;
    const max = Math.max(...nilai) + 5000;

    ctx.clearRect(0, 0, width, height);

    ctx.strokeStyle = palette.grid;
    ctx.lineWidth = 1;
    ctx.fillStyle = palette.label;
    ctx.font = "11px Arial";
    ctx.textAlign = "right";

    for (let i = 0; i <= 4; i++) {
        const ratio = i / 4;
        const y = padding.atas + areaHeight * ratio;
        const nilaiGrid = Math.round(max - (max - min) * ratio);

        ctx.beginPath();
        ctx.moveTo(padding.kiri, y);
        ctx.lineTo(width - padding.kanan, y);
        ctx.stroke();

        ctx.fillText(formatAngka(nilaiGrid), padding.kiri - 8, y + 4);
    }

    ctx.beginPath();

    nilai.forEach((angka, index) => {
        const x = padding.kiri +
            (areaWidth / Math.max(1, nilai.length - 1)) * index;

        const y = padding.atas +
            ((max - angka) / (max - min)) * areaHeight;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.strokeStyle = palette.line;
    ctx.lineWidth = 3;
    ctx.stroke();

    nilai.forEach((angka, index) => {
        const x = padding.kiri +
            (areaWidth / Math.max(1, nilai.length - 1)) * index;

        const y = padding.atas +
            ((max - angka) / (max - min)) * areaHeight;

        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = palette.line;
        ctx.fill();
    });

    ctx.fillStyle = palette.label;
    ctx.font = "12px Arial";
    ctx.textAlign = "center";

    label.forEach((tahun, index) => {
        const x = padding.kiri +
            (areaWidth / Math.max(1, label.length - 1)) * index;

        ctx.fillText(tahun, x, height - 12);
    });
}


/* =====================================================
   9. FUNGSI GRAFIK BATANG
   ===================================================== */

function gambarGrafikBatang(canvasId, label, nilai, satuan = "", barColor = null) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const palette = getChartPalette();
    const ctx = canvas.getContext("2d");

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth || 600;
    const height = canvas.clientHeight || 300;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const padding = {
        atas: 32,
        bawah: 40,
        kiri: 48,
        kanan: 20
    };

    const areaWidth = width - padding.kiri - padding.kanan;
    const areaHeight = height - padding.atas - padding.bawah;

    const nilaiMaksimum = Math.max(...nilai, 1) * 1.25;
    const jarak = areaWidth / nilai.length;
    const lebarBatang = Math.min(48, jarak * 0.55);

    ctx.strokeStyle = palette.grid;

    for (let i = 0; i <= 4; i++) {
        const y = padding.atas + (areaHeight / 4) * i;

        ctx.beginPath();
        ctx.moveTo(padding.kiri, y);
        ctx.lineTo(width - padding.kanan, y);
        ctx.stroke();
    }

    nilai.forEach((angka, index) => {
        const tinggi = (angka / nilaiMaksimum) * areaHeight;

        const x = padding.kiri +
            jarak * index +
            (jarak - lebarBatang) / 2;

        const y = padding.atas + areaHeight - tinggi;

        ctx.fillStyle = barColor || palette.barPenambahan;
        ctx.fillRect(x, y, lebarBatang, tinggi);

        ctx.fillStyle = palette.value;
        ctx.font = "11px Arial";
        ctx.textAlign = "center";

        const teksNilai = satuan === "%"
            ? formatPersen(angka)
            : formatAngka(angka) + satuan;

        ctx.fillText(teksNilai, x + lebarBatang / 2, y - 8);

        ctx.fillStyle = palette.label;
        ctx.fillText(label[index], x + lebarBatang / 2, height - 12);
    });
}


/* =====================================================
   10. GRAFIK PENAMBAHAN & PERTUMBUHAN
   ===================================================== */

function buatGrafikPenambahan() {
    const palette = getChartPalette();
    const filtered = dataPenduduk.filter(item => item.penambahan !== null);

    gambarGrafikBatang(
        "grafikPenambahan",
        filtered.map(item => item.tahun),
        filtered.map(item => item.penambahan),
        "",
        palette.barPenambahan
    );
}

function buatGrafikPertumbuhan() {
    const palette = getChartPalette();
    const filtered = dataPenduduk.filter(item => item.pertumbuhan !== null);

    gambarGrafikBatang(
        "grafikPertumbuhan",
        filtered.map(item => item.tahun),
        filtered.map(item => item.pertumbuhan),
        "%",
        palette.barPertumbuhan
    );
}

function renderSemuaGrafik() {
    buatGrafik();
    buatGrafikPenambahan();
    buatGrafikPertumbuhan();
}


/* =====================================================
   11. ANALISIS & INFOGRAFIS
   ===================================================== */

function tampilkanAnalisis() {
    const wadah = document.getElementById("analisisPenduduk");
    if (!wadah) return;

    const pertama = dataTerlama();
    const terakhir = dataTerbaru();

    const selisih = terakhir.jumlah - pertama.jumlah;
    const persentase = ((selisih / pertama.jumlah) * 100).toFixed(2);
    const rentangTahun = terakhir.tahun - pertama.tahun;
    const rataRata = Math.round(selisih / rentangTahun);

    wadah.innerHTML = `
        <h4>Ringkasan Perkembangan (${pertama.tahun}–${terakhir.tahun})</h4>

        <p>
            Jumlah penduduk Kabupaten Bojonegoro meningkat sebesar
            <strong>${formatAngka(selisih)} jiwa</strong>
            (<strong>${persentase}%</strong>), dari
            <strong>${formatAngka(pertama.jumlah)}</strong> pada ${pertama.tahun}
            menjadi <strong>${formatAngka(terakhir.jumlah)}</strong> pada ${terakhir.tahun}.
        </p>

        <p>
            Rata-rata penambahan sekitar <strong>${formatAngka(rataRata)} jiwa/tahun</strong>.
            Pada ${terakhir.tahun}, komposisi tercatat
            <strong>${formatAngka(terakhir.laki)}</strong> laki-laki dan
            <strong>${formatAngka(terakhir.perempuan)}</strong> perempuan,
            dengan penambahan tahunan <strong>${formatAngka(terakhir.penambahan)} jiwa</strong>
            (${formatPersen(terakhir.pertumbuhan)}).
        </p>
    `;
}

function tampilkanInfografis() {
    const wadah = document.getElementById("ringkasanInfografis");
    if (!wadah) return;

    const pertama = dataTerlama();
    const terakhir = dataTerbaru();

    const selisih = terakhir.jumlah - pertama.jumlah;
    const pertumbuhan = ((selisih / pertama.jumlah) * 100).toFixed(2);

    wadah.innerHTML = `
        <div class="infografis-card">
            <h3>Infografis Penduduk Bojonegoro</h3>

            <p>Periode ${pertama.tahun}–${terakhir.tahun}</p>

            <div class="infografis-grid">

                <div class="infografis-item">
                    <h4>${formatAngka(terakhir.jumlah)}</h4>
                    <p>Total Penduduk (${terakhir.tahun})</p>
                </div>

                <div class="infografis-item">
                    <h4>${formatAngka(selisih)}</h4>
                    <p>Akumulasi Penambahan</p>
                </div>

                <div class="infografis-item">
                    <h4>${pertumbuhan}%</h4>
                    <p>Pertumbuhan Kumulatif</p>
                </div>

            </div>

            <p class="infografis-footer">
                Sumber: Rekapitulasi Jumlah Penduduk Menurut Kecamatan
                Kabupaten Bojonegoro (2018–2023).
            </p>
        </div>
    `;
}


/* =====================================================
   12. EKSPOR CSV & KONTROL UI
   ===================================================== */

function unduhDataCSV() {
    const judul = [
        "No",
        "Tahun",
        "Laki-laki",
        "Perempuan",
        "Jumlah Penduduk",
        "Penambahan Penduduk",
        "Pertumbuhan (%)"
    ];

    const baris = dataPenduduk.map((item, index) => [
        index + 1,
        item.tahun,
        item.laki,
        item.perempuan,
        item.jumlah,
        item.penambahan ?? "",
        item.pertumbuhan ?? ""
    ]);

    const isiCSV = [judul, ...baris].map(row => row.join(";")).join("\n");

    const blob = new Blob(
        ["\uFEFF" + isiCSV],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "data-penduduk-bojonegoro-2018-2023.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}

function aktifkanEksporCSV() {
    const tombol = document.getElementById("btnExportCSV");
    if (tombol) tombol.addEventListener("click", unduhDataCSV);
}

function aktifkanModeTema() {
    const tombol = document.getElementById("toggleTheme");
    if (!tombol) return;

    tombol.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const modeGelap = document.body.classList.contains("dark-mode");
        tombol.textContent = modeGelap ? "☀️ Mode Terang" : "🌙 Mode Gelap";
        renderSemuaGrafik();
    });
}

function aktifkanMenuMobile() {
    const tombol = document.getElementById("menuToggle");
    const navigasi = document.querySelector(".nav-links");
    if (!tombol || !navigasi) return;

    tombol.addEventListener("click", () => {
        navigasi.classList.toggle("active");
    });

    navigasi.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigasi.classList.remove("active");
        });
    });
}

function aktifkanBackToTop() {
    const tombol = document.getElementById("backToTop");
    if (!tombol) return;

    tombol.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

function tampilkanTahunFooter() {
    const elemen = document.getElementById("tahunFooter");
    if (elemen) elemen.textContent = new Date().getFullYear();
}

let resizeTimer;
window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderSemuaGrafik, 200);
});

document.addEventListener("DOMContentLoaded", () => {
    tampilkanStatistik();
    tampilkanTabel();
    renderSemuaGrafik();
    tampilkanAnalisis();
    tampilkanInfografis();
    aktifkanKontrolTabel();
    aktifkanEksporCSV();
    aktifkanModeTema();
    aktifkanMenuMobile();
    aktifkanBackToTop();
    tampilkanTahunFooter();
});