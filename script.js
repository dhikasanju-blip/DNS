/* DNS LAB – script.js | Data hanya disimpan di memori JavaScript (hilang saat refresh) */
// ===== EDIT IDENTITAS DI SINI =====
const ID = { nama: "I Gusti Bagus Agung Sanjudhika Utama", prodi: "Rekayasa Sistem Komputer", kampus: "INSTIKI" };

// ===== MATERI (10 halaman) : t=judul, p=penjelasan, l=poin, ex=contoh nyata, more=tambahan, n=[ikon,label,deskripsi] =====
const P = [
{t:"Pengertian DNS",p:"Domain Name System (DNS) adalah sistem penamaan hierarkis dan terdistribusi yang menerjemahkan nama domain yang mudah diingat manusia menjadi alamat IP yang dipahami komputer. Ibarat buku telepon internet: kamu mencari nama, DNS memberi nomornya.",
 l:["Sejarah: awalnya ARPANET memakai satu berkas HOSTS.TXT yang dikelola manual. Makin banyak komputer, cara ini tidak lagi praktis.","Tahun 1983 Paul Mockapetris merancang DNS (kemudian dibakukan di RFC 1034 dan 1035).","Tujuan: tak perlu menghafal angka, nama bisa dikelola terdistribusi, dan alamat server boleh berubah tanpa mengubah nama.","Hubungan: domain = nama, IP Address = alamat. Satu domain dapat menunjuk ke satu atau banyak IP."],
 ex:"Kamu mengetik instiki.ac.id, bukan 203.0.113.25. DNS yang mencarikan angkanya.",more:"IPv4 terdiri dari 4 angka (contoh 203.0.113.25), IPv6 lebih panjang (contoh 2001:db8::1) karena alamat IPv4 hampir habis.",
 n:[["🌐","Domain","Nama yang mudah diingat manusia, misalnya instiki.ac.id."],["📖","DNS","Buku telepon internet: mencocokkan nama domain dengan alamat IP."],["🔢","IP Address","Alamat numerik server, misalnya 203.0.113.25 (IPv4) atau 2001:db8::1 (IPv6)."]]},
{t:"Fungsi DNS",p:"DNS bekerja di balik layar setiap kali kita memakai internet. Tanpa DNS, kita harus menghafal deretan angka untuk setiap situs.",
 l:["Fungsi utama: menerjemahkan nama domain menjadi IP Address.","Mempermudah akses website: cukup ingat nama, bukan angka.","Fleksibel: pemilik situs bisa pindah server, cukup mengubah record DNS.","Mengarahkan layanan lain, misalnya email lewat MX Record."],
 ex:"Saat membuka google.com, ponselmu otomatis menanyakan IP-nya ke DNS dalam hitungan milidetik.",more:"DNS juga dipakai untuk pembagian beban (satu domain, beberapa server) dan verifikasi domain, misalnya lewat TXT Record.",
 n:[["⌨️","Ketik Nama","Pengguna mengetik nama seperti google.com, bukan deretan angka."],["❓","Tanya DNS","Browser meminta DNS mencari IP milik nama tersebut."],["🔢","Dapat IP","DNS menerjemahkan domain menjadi IP Address server tujuan."],["✅","Web Terbuka","Browser terhubung ke server dan menampilkan halaman."]]},
{t:"Cara Kerja DNS",p:"Saat kamu membuka website, browser tidak langsung tahu IP-nya. Terjadi serangkaian pertanyaan antar server DNS sampai ditemukan jawaban. Klik tiap tahap atau tekan Putar Animasi.",
 l:["Browser dan sistem operasi memeriksa cache lebih dulu.","Jika kosong, pertanyaan dikirim ke DNS Resolver.","Resolver bertanya ke Root, lalu TLD, lalu Authoritative Name Server.","IP dikembalikan ke browser, lalu halaman dimuat."],
 ex:"Membuka www.contoh.com: resolver → root (.) → TLD .com → name server contoh.com → IP 203.0.113.10.",more:"Seluruh proses ini biasanya hanya puluhan milidetik. Jawaban disimpan sementara (cache) agar kunjungan berikutnya lebih cepat.",
 n:[["💻","Browser","Pengguna mengetik www.contoh.com. Browser dan OS cek cache; jika kosong, tanya resolver."],["🧭","Resolver","Resolver (milik ISP atau 8.8.8.8) mencari jawaban, mulai dari cache-nya."],["🌍","Root","Root tidak tahu IP-nya, tetapi menunjuk server TLD untuk .com."],["🏷️","TLD","Server TLD .com menunjuk ke name server milik contoh.com."],["📒","Otoritatif","Server resmi memberi jawaban final: IP address contoh.com."],["🖥️","Website","IP dikirim ke browser, lalu browser menghubungi web server dan memuat halaman."]]},
{t:"DNS Resolver",p:"DNS Resolver (recursive resolver) adalah perantara antara perangkatmu dan hierarki DNS. Ia menerima pertanyaan dan bertanggung jawab mencari jawabannya sampai tuntas.",
 l:["Pengertian: server yang menerima query dari klien dan mencarikan jawabannya.","Fungsi: mencari IP, menyimpan cache, mempercepat akses berikutnya.","Cara kerja: cek cache; jika tidak ada, telusuri root → TLD → authoritative secara rekursif.","Umumnya disediakan ISP, atau layanan publik seperti 8.8.8.8 (Google) dan 1.1.1.1 (Cloudflare)."],
 ex:"Mengganti DNS di pengaturan Wi-Fi ke 1.1.1.1 berarti kamu memakai resolver Cloudflare.",more:"TTL (Time To Live) menentukan berapa lama jawaban boleh disimpan di cache sebelum harus ditanyakan ulang.",
 n:[["👤","Klien","Aplikasi di perangkat mengirim pertanyaan ke resolver."],["🗃️","Cache","Resolver cek cache. Jika ada dan TTL belum habis, langsung dijawab."],["🔁","Rekursif","Jika tidak ada, resolver menelusuri root, TLD, lalu authoritative atas nama klien."],["📤","Jawaban","Hasil dikirim ke klien dan disimpan di cache sesuai TTL."]]},
{t:"Root Server",p:"Root Server berada di puncak hierarki DNS. Ia mengelola zona root (titik \".\") dan menjadi titik awal pencarian ketika resolver tidak punya jawaban di cache.",
 l:["Pengertian: server DNS tingkat tertinggi yang mengetahui letak server TLD.","Peran: merujuk resolver ke server TLD yang tepat, bukan memberi IP website.","Ada 13 identitas root (A sampai M) yang dijalankan banyak organisasi; ratusan server fisik tersebar lewat anycast.","Hubungan: Resolver → Root → TLD → Authoritative."],
 ex:"Untuk contoh.com, root menjawab: \"Urusan .com ada di server TLD .com, tanya ke sana.\"",more:"Anycast membuat satu alamat root dilayani server terdekat, sehingga cepat dan tahan gangguan.",
 n:[["🧭","Resolver","Bertanya ke root: siapa yang mengurus .com?"],["🌍","Root Server","Menyimpan daftar server TLD dan memberi rujukan."],["🏷️","TLD Server","Tujuan rujukan berikutnya; root sendiri tidak menyimpan IP website."]]},
{t:"TLD Server",p:"Top-Level Domain (TLD) adalah bagian paling kanan dari nama domain. Server TLD menyimpan daftar name server untuk semua domain yang berakhiran sama.",
 l:["gTLD (generic): .com, .org, .net.","ccTLD (country code): .id (Indonesia), .jp, .uk.","Fungsi TLD Server: menunjuk ke authoritative name server milik sebuah domain.","Registry mengelola TLD; .id dikelola PANDI."],
 ex:"Pada kampus.ac.id, TLD-nya .id; pada wikipedia.org, TLD-nya .org.",more:"Di Indonesia ada turunan seperti .ac.id (akademik), .go.id (pemerintah), .co.id (bisnis), dan .sch.id (sekolah).",
 n:[["🌍","Root","Merujuk resolver ke TLD sesuai akhiran domain."],["🌐",".com","gTLD umum, banyak dipakai komersial. Contoh: google.com."],["🏛️",".org","gTLD untuk organisasi. Contoh: wikipedia.org."],["🇮🇩",".id","ccTLD Indonesia, dikelola PANDI. Contoh: go.id, ac.id."]]},
{t:"Authoritative Name Server",p:"Authoritative Name Server adalah server DNS resmi yang menyimpan data asli sebuah domain. Di sinilah jawaban akhir (IP) ditemukan.",
 l:["Pengertian: server yang memegang zona DNS dan berwenang menjawab untuk domain tertentu.","Fungsi: memberi jawaban final, bukan sekadar rujukan.","Hubungan dengan IP website: record A/AAAA di server ini menyimpan IP web server.","Dikelola lewat registrar, hosting, atau layanan seperti Cloudflare."],
 ex:"Saat mengatur domain di panel hosting, kamu sebenarnya mengedit zona di authoritative name server.",more:"Setiap domain minimal punya dua NS (misal ns1 dan ns2) agar tetap berfungsi bila salah satu mati.",
 n:[["🏷️","TLD","Menunjuk ke name server milik pemilik domain."],["📒","Auth NS","Server resmi penyimpan zona DNS domain."],["📄","Zona/Record","Berisi A, AAAA, MX, CNAME, dan lainnya."],["🔢","IP Website","Jawaban final: IP server website."]]},
{t:"Jenis dan Komponen DNS",p:"Data di authoritative name server disimpan dalam bentuk DNS Record. Tiap jenis record punya tugas berbeda. Klik tiap record untuk melihat contoh.",
 l:["A Record: domain → IPv4.","AAAA Record: domain → IPv6.","CNAME: alias yang menunjuk ke nama domain lain.","MX Record: menentukan server email.","NS Record: menunjuk name server yang berwenang."],
 ex:"Situs kampus memakai A untuk web, MX untuk email, dan CNAME agar www mengikuti domain utama.",more:"Record lain: TXT (verifikasi dan keamanan email), PTR (IP → nama), SOA (info zona).",
 n:[["🔢","A","A Record: domain ke IPv4. Contoh: contoh.com A 203.0.113.10"],["🔣","AAAA","AAAA Record: domain ke IPv6. Contoh: contoh.com AAAA 2001:db8::10"],["🔗","CNAME","CNAME: alias nama lain. Contoh: www.contoh.com CNAME contoh.com"],["✉️","MX","MX Record: server penerima email. Contoh: contoh.com MX 10 mail.contoh.com"],["📒","NS","NS Record: name server berwenang. Contoh: contoh.com NS ns1.hosting.net"]]},
{t:"Contoh dan Permasalahan DNS",p:"DNS terlibat dalam hampir semua aktivitas daring. Ketika ia bermasalah, kita sering melihat pesan error tertentu. Klik tiap kasus untuk memahami penyebab dan solusinya.",
 l:["Sehari-hari: membuka media sosial, mengirim email, kuliah daring, dan game online.","DNS_PROBE_FINISHED_NXDOMAIN: domain tidak ditemukan.","DNS Server Not Responding: server DNS tidak menjawab.","Solusi umumnya sederhana dan bisa dicoba sendiri."],
 ex:"Salah ketik gogle.com menghasilkan NXDOMAIN karena domain itu tidak ada.",more:"Untuk flush DNS di Windows buka Command Prompt lalu ketik ipconfig /flushdns.",
 n:[["📱","Sehari-hari","DNS bekerja saat membuka sosmed, email, atau kuliah daring: tiap nama domain diterjemahkan lebih dulu."],["❌","NXDOMAIN","Penyebab: salah ketik, domain kedaluwarsa atau belum diatur, cache DNS rusak. Solusi: cek ejaan, flush DNS, ganti DNS server."],["⏱️","Tak Merespons","DNS Server Not Responding. Penyebab: gangguan ISP, router bermasalah, firewall atau VPN. Solusi: restart router, ganti ke 8.8.8.8 atau 1.1.1.1."],["🛠️","Langkah Umum","Cek koneksi, coba situs lain, restart router, flush DNS, lalu ganti DNS server."]]},
{t:"Rangkuman DNS",p:"DNS adalah sistem yang menerjemahkan nama domain menjadi IP Address melalui kerja sama resolver, root, TLD, dan authoritative name server. Ulangi alurnya di diagram berikut sebelum mengerjakan kuis.",
 l:["DNS = penerjemah domain ke IP.","Resolver mencari jawaban dan menyimpan cache.","Root → TLD → Authoritative: tiga tingkat hierarki.","Record penting: A, AAAA, CNAME, MX, NS.","Masalah umum: NXDOMAIN dan server tidak merespons."],
 ex:"Persiapan kuis: pahami urutan alur, fungsi tiap server, dan arti tiap record.",more:"Tips kuis: tanyakan pada diri sendiri, \"Siapa yang bertanya, siapa yang menjawab, dan jawabannya berupa apa?\"",
 n:[["💻","Browser","Meminta halaman dan menanyakan IP domain."],["🧭","Resolver","Mencari jawaban untuk klien dan menyimpan cache."],["🌍","Root","Merujuk ke server TLD."],["🏷️","TLD","Merujuk ke authoritative name server."],["📒","Otoritatif","Memberi jawaban final berupa IP."],["🖥️","Website","Browser terhubung ke IP dan memuat halaman."]]}
];

// ===== KUIS (10 soal) : [soal, [4 pilihan], indeks benar, penjelasan] =====
const Q = [
["Apa kepanjangan DNS?",["Dynamic Network Service","Domain Name System","Data Name Server","Domain Network Security"],1,"DNS adalah Domain Name System, sistem penamaan yang memetakan domain ke IP."],
["Fungsi utama DNS adalah...",["Mengenkripsi data","Mempercepat bandwidth","Menerjemahkan domain menjadi IP Address","Menyimpan file website"],2,"DNS menerjemahkan nama domain yang mudah diingat menjadi alamat IP."],
["Urutan pencarian DNS yang benar adalah...",["Resolver → Root → TLD → Authoritative","Resolver → Authoritative → TLD → Root","Root → Resolver → Authoritative → TLD","TLD → Root → Resolver → Authoritative"],0,"Resolver menelusuri dari atas hierarki: Root, TLD, lalu Authoritative."],
["Tugas DNS Resolver adalah...",["Menyimpan zona domain secara resmi","Menerima pertanyaan klien dan mencarikan jawabannya","Menjual nama domain","Menghosting website"],1,"Resolver adalah perantara yang mencari jawaban dan menyimpannya di cache."],
["Root Server memberi rujukan ke...",["IP website langsung","Router pengguna","Database email","Server TLD yang sesuai"],3,"Root tidak menyimpan IP website; ia menunjuk server TLD."],
["Apa jenis TLD .id?",["gTLD","Subdomain","ccTLD","Root zone"],2,".id adalah country code TLD (ccTLD) untuk Indonesia, dikelola PANDI."],
["Server yang memberi jawaban final berupa IP domain adalah...",["Root Server","TLD Server","Resolver","Authoritative Name Server"],3,"Authoritative name server menyimpan record asli dan menjawab secara resmi."],
["Record yang memetakan domain ke alamat IPv6 adalah...",["A","AAAA","MX","CNAME"],1,"AAAA Record untuk IPv6, A Record untuk IPv4."],
["MX Record berfungsi untuk...",["Menentukan IPv6","Membuat alias nama","Menentukan server email","Menunjuk name server"],2,"MX (Mail Exchange) menentukan server yang menerima email domain."],
["Pesan DNS_PROBE_FINISHED_NXDOMAIN berarti...",["Server DNS terlalu cepat","Wi-Fi tanpa password","Browser kedaluwarsa","Domain yang diminta tidak ditemukan"],3,"NXDOMAIN = Non-Existent Domain: domain tidak ada atau tidak terdaftar di DNS."]
];

// ===== STATE (memori JavaScript) =====
const S = { p: -1, seen: new Set(), ans: Array(10).fill(null), sub: false };
const $ = s => document.querySelector(s), app = $("#app");
let tm = [];
const sims = { "google.com": "142.250.190.14", "instiki.ac.id": "203.0.113.25", "wikipedia.org": "208.80.154.224" };

function go(p) { tm.forEach(clearTimeout); tm = []; S.p = p; if (p >= 0 && p < 10) S.seen.add(p); render(); scrollTo(0, 0); }

function render() {
  $("#bar").style.width = S.seen.size * 10 + "%";
  $("#pt").textContent = S.seen.size + "/10";
  app.innerHTML = S.p < 0 ? home() : S.p < 10 ? page(S.p) : quiz();
  if (S.p >= 0 && S.p < 10) sel(0, true);
}

function home() {
  return `<section class="card"><div class="hero"><div>
  <div class="meta">Media Pembelajaran Interaktif</div>
  <h1>DNS LAB<br>Domain Name System</h1>
  <p>Pelajari bagaimana nama domain berubah menjadi alamat IP lewat 10 materi bergambar, animasi alur DNS, diagram interaktif, dan kuis 10 soal.</p>
  <div class="id"><b>Nama:</b> ${ID.nama}<br><b>Program Studi:</b> ${ID.prodi}<br><b>Perguruan Tinggi:</b> ${ID.kampus}</div>
  <div class="row"><button class="btn" data-go="0">▶ Mulai Belajar</button><button class="ghost" data-go="10">Langsung ke Kuis</button></div></div>
  <svg viewBox="0 0 300 220" role="img" aria-label="Ilustrasi jaringan DNS"><defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>
  <g stroke="url(#hg)" stroke-width="2.5" fill="none" stroke-dasharray="6 5" class="ln"><path d="M150 50L70 120M150 50L230 120M70 120L40 185M70 120L110 185M230 120L190 185M230 120L260 185"/></g>
  <g fill="#16244d" stroke="#22d3ee" stroke-width="2.5"><circle cx="150" cy="50" r="26"/><circle cx="70" cy="120" r="20"/><circle cx="230" cy="120" r="20"/></g>
  <g fill="#8b5cf6"><circle cx="40" cy="185" r="12"/><circle cx="110" cy="185" r="12"/><circle cx="190" cy="185" r="12"/><circle cx="260" cy="185" r="12"/></g>
  <text x="150" y="56" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ecff">DNS</text>
  <circle r="5" fill="#22d3ee"><animateMotion dur="3s" repeatCount="indefinite" path="M150 50L70 120L110 185L70 120L150 50L230 120L260 185L230 120Z"/></circle></svg></div>
  <h2>Petunjuk Penggunaan</h2><ul>
  <li>Tekan <b>Mulai Belajar</b>, lalu pindah materi dengan tombol <b>Sebelumnya / Berikutnya</b> atau titik indikator.</li>
  <li>Klik lingkaran pada diagram untuk membaca penjelasan tiap bagian, atau tekan <b>Putar Animasi</b>.</li>
  <li>Tekan <b>Penjelasan tambahan</b> untuk materi pelengkap.</li>
  <li>Progress belajar tampil di bar atas. Tombol <b>Beranda</b> kembali ke halaman ini.</li>
  <li>Setelah 10 materi, kerjakan kuis. Nilai maksimal 100 (10 poin per soal benar).</li></ul>
  <h2>Daftar Materi</h2><div class="grid">${P.map((x, i) => `<button class="${S.seen.has(i) ? "seen" : ""}" data-go="${i}">${i + 1}. ${x.t}</button>`).join("")}<button data-go="10">★ Kuis Interaktif</button></div></section>`;
}

function flow(N) {
  const n = N.length, x = i => 50 + i * 500 / (n - 1);
  let s = `<svg viewBox="0 0 600 125" class="flow" role="img" aria-label="Diagram interaktif">`;
  for (let i = 0; i < n - 1; i++) s += `<line class="ln" x1="${x(i)}" y1="50" x2="${x(i + 1)}" y2="50"/>`;
  N.forEach((a, i) => s += `<g class="nd" data-i="${i}" tabindex="0" role="button" aria-label="${a[1]}"><circle cx="${x(i)}" cy="50" r="27"/><text class="ic" x="${x(i)}" y="58">${a[0]}</text><text class="lb" x="${x(i)}" y="102">${a[1]}</text></g>`);
  return s + `<circle id="pk" r="6" cx="50" cy="50"/></svg>`;
}

function page(i) {
  const d = P[i], last = i == 9;
  return `<section class="card"><div class="meta">Materi ${i + 1} dari 10</div><h1>${d.t}</h1><p>${d.p}</p>
  <div class="viz">${flow(d.n)}<div class="desc" id="desc"></div><div class="row" style="margin-top:8px"><button class="btn" data-act="play">▶ Putar Animasi</button></div></div>
  <ul>${d.l.map(x => `<li>${x}</li>`).join("")}</ul>
  <div class="ex"><b>Contoh nyata:</b> ${d.ex}</div>
  ${i == 0 ? `<div class="viz sim"><b>Coba sendiri:</b> pilih domain untuk melihat IP (angka ilustrasi).<br>${Object.keys(sims).map(k => `<button class="ghost" data-d="${k}">${k}</button>`).join("")}<output id="lk">Pilih salah satu domain…</output></div>` : ""}
  <button class="ghost" data-act="more">＋ Penjelasan tambahan</button><div class="more" id="more" hidden>${d.more}</div>
  <div class="nav"><button class="ghost" data-go="${i - 1}">◀ ${i ? "Sebelumnya" : "Beranda"}</button>
  <div class="dots">${P.map((_, k) => `<button class="dot ${k == i ? "cur" : S.seen.has(k) ? "seen" : ""}" data-go="${k}" aria-label="Materi ${k + 1}"></button>`).join("")}</div>
  <button class="btn" data-go="${i + 1}">${last ? "Mulai Kuis ▶" : "Berikutnya ▶"}</button></div></section>`;
}

function sel(i, quiet) {
  const N = P[S.p].n;
  document.querySelectorAll(".nd").forEach((g, k) => { g.classList.toggle("on", k == i); g.classList.toggle("done", k < i); });
  $("#pk").style.transform = `translateX(${i * 500 / (N.length - 1)}px)`;
  $("#desc").innerHTML = quiet ? "👆 Klik sebuah lingkaran atau tekan <b>Putar Animasi</b>." : `<b>${N[i][1]}</b> — ${N[i][2]}`;
}

function quiz() {
  const b = S.ans.filter((a, i) => a === Q[i][2]).length;
  return `<section class="card"><div class="meta">Kuis Interaktif</div><h1>Uji Pemahamanmu</h1>
  ${S.sub ? `<div class="res"><div class="score">${b * 10}<small>/100</small></div><div>✅ Benar: <b>${b}</b><br>❌ Salah: <b>${10 - b}</b><br>${b >= 8 ? "Hebat! Pemahamanmu sangat baik." : b >= 6 ? "Cukup baik, ulangi materi yang kurang." : "Pelajari lagi materinya, lalu coba lagi."}</div></div>` : "<p>10 soal pilihan ganda. Setiap jawaban benar bernilai 10 poin (maksimal 100).</p>"}
  ${Q.map((q, i) => { const a = S.ans[i], ok = a === q[2]; return `<div class="q ${S.sub ? (ok ? "ok" : "bad") : ""}"><p><b>${i + 1}.</b> ${q[0]}</p>${q[1].map((o, k) => `<label><input type="radio" name="q${i}" value="${k}" ${a === k ? "checked" : ""} ${S.sub ? "disabled" : ""}> ${"ABCD"[k]}. ${o}</label>`).join("")}${S.sub ? `<div class="ex">${ok ? "✅ Benar!" : "❌ Salah. Jawaban benar: " + "ABCD"[q[2]] + "."} ${q[3]}</div>` : ""}</div>`; }).join("")}
  <div class="row">${S.sub ? `<button class="btn" data-act="retry">↻ Ulangi Kuis</button>` : `<button class="btn" data-act="send">Kirim Jawaban</button>`}<button class="ghost" data-go="9">◀ Materi 10</button><button class="ghost" data-go="-1">⌂ Beranda</button></div><p id="warn"></p></section>`;
}

// ===== EVENT =====
document.addEventListener("click", e => {
  const g = e.target.closest("[data-go]"); if (g) return go(+g.dataset.go);
  const n = e.target.closest(".nd"); if (n) { tm.forEach(clearTimeout); return sel(+n.dataset.i); }
  const d = e.target.closest("[data-d]"); if (d) return void ($("#lk").textContent = `${d.dataset.d} → ${sims[d.dataset.d]}`);
  const a = e.target.closest("[data-act]"); if (!a) return;
  const t = a.dataset.act;
  if (t == "play") { tm.forEach(clearTimeout); tm = P[S.p].n.map((_, i) => setTimeout(() => sel(i), i * 1500)); }
  if (t == "more") { const m = $("#more"); m.hidden = !m.hidden; a.textContent = m.hidden ? "＋ Penjelasan tambahan" : "－ Tutup penjelasan"; }
  if (t == "send") { const k = S.ans.filter(x => x === null).length; if (k) return void ($("#warn").textContent = `Masih ada ${k} soal yang belum dijawab.`); S.sub = true; render(); scrollTo(0, 0); }
  if (t == "retry") { S.ans.fill(null); S.sub = false; render(); scrollTo(0, 0); }
});
document.addEventListener("keydown", e => { const n = e.target.closest && e.target.closest(".nd"); if (n && (e.key == "Enter" || e.key == " ")) { e.preventDefault(); sel(+n.dataset.i); } });
document.addEventListener("change", e => { if (e.target.type == "radio") S.ans[+e.target.name.slice(1)] = +e.target.value; });
render();
