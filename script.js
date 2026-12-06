// logika java script

var T = [
  { id: "W1", z: "Window Bar", x: 4, y: 8, w: 14, h: 13, s: 1, p: 2, wf: 92 },
  { id: "W2", z: "Window Bar", x: 20, y: 8, w: 14, h: 13, s: 1, p: 2, wf: 92 },
  { id: "W3", z: "Window Bar", x: 36, y: 8, w: 14, h: 13, s: 1, p: 2, wf: 88 },
  { id: "W4", z: "Window Bar", x: 52, y: 8, w: 14, h: 13, s: 1, p: 1, wf: 88 },
  { id: "Q1", z: "Quiet Zone", x: 4, y: 34, w: 18, h: 17, s: 2, p: 4, wf: 78 },
  { id: "Q2", z: "Quiet Zone", x: 4, y: 56, w: 18, h: 17, s: 2, p: 4, wf: 78 },
  { id: "Q3", z: "Quiet Zone", x: 26, y: 34, w: 18, h: 17, s: 2, p: 3, wf: 74 },
  { id: "Q4", z: "Quiet Zone", x: 26, y: 56, w: 18, h: 17, s: 2, p: 2, wf: 74 },
  { id: "S1", z: "Social Table", x: 50, y: 34, w: 22, h: 22, s: 6, p: 4, wf: 55 },
  { id: "S2", z: "Social Table", x: 50, y: 62, w: 22, h: 22, s: 6, p: 3, wf: 55 },
  { id: "P1", z: "Private Booth", x: 78, y: 8, w: 18, h: 22, s: 4, p: 6, wf: 120 },
  { id: "P2", z: "Private Booth", x: 78, y: 34, w: 18, h: 22, s: 4, p: 6, wf: 120 },
];
var SUR = {
  "Window Bar": 3000,
  "Quiet Zone": 2000,
  "Social Table": 0,
  "Private Booth": 8000,
};
var PRICE = { 1: 15000, 2: 28000, 3: 40000, 6: 70000, 10: 100000 },
  LBL = { 1: "1 jam", 2: "2 jam", 3: "3 jam", 6: "6 jam", 10: "Full day" };
var S = {
  start: 10,
  dur: 3,
  plug: 0,
  wifi: 0,
  sel: null,
  stu: false,
  booked: {},
  code: null,
};
var $ = function (i) {
  return document.getElementById(i);
};
var rp = function (n) {
  return "Rp" + Math.round(n).toLocaleString("id-ID");
};
T.forEach(function (t, i) {
  t.n = i + 1;
});
function busy(t) {
  for (var h = S.start; h < S.start + S.dur; h++) {
    if (S.booked[t.id + h] || (t.n * 7 + h * 13 + t.n * h) % 12 < 2)
      return true;
  }
  return false;
}
function match(t) {
  return t.p >= S.plug && t.wf >= S.wifi;
}
function price(t) {
  var b = PRICE[S.dur],
    sur = SUR[t.z] * S.dur,
    sub = b + sur,
    disc = S.stu ? sub * 0.1 : 0;
  return {
    b: b,
    sur: sur,
    disc: disc,
    tot: sub - disc,
    per: S.dur * 15000 + sur,
  };
}

function buildFloor() {
  var f = $("floor"),
    h = "";
  h +=
    '<div class="zl" style="left:4%;top:1.5%">Window Bar</div><div class="zl" style="left:4%;top:28%">Quiet Zone</div><div class="zl" style="left:50%;top:28%">Social</div><div class="zl" style="left:78%;top:2%;display:none">Booth</div>';
  h +=
    '<div class="deco" style="left:78%;top:62%;width:18%;height:22%">☕ Bar &amp; Kasir</div><div class="deco" style="left:38%;top:90%;width:22%;height:8%">🚪 Pintu masuk</div>';
  T.forEach(function (t) {
    h +=
      '<button class="t" id="t' +
      t.id +
      '" style="left:' +
      t.x +
      "%;top:" +
      t.y +
      "%;width:" +
      t.w +
      "%;height:" +
      t.h +
      '%" data-id="' +
      t.id +
      '">' +
      t.id +
      "<small>" +
      t.s +
      " kursi</small></button>";
  });
  f.innerHTML = h;
  f.onclick = function (e) {
    var b = e.target.closest(".t");
    if (!b) return;
    var t = T.filter(function (x) {
      return x.id === b.dataset.id;
    })[0];
    if (busy(t)) return;
    S.sel = t.id;
    S.code = null;
    render();
  };
}

function render() {
  var free = 0,
    plugs = 0,
    wmax = 0,
    sel = T.filter(function (t) {
      return t.id === S.sel;
    })[0];
  if (sel && busy(sel)) {
    S.sel = null;
    sel = null;
  }
  T.forEach(function (t) {
    var b = busy(t),
      el = $("t" + t.id);
    el.className =
      "t " +
      (b ? "busy" : "free") +
      (!b && !match(t) ? " dim" : "") +
      (t.id === S.sel ? " sel" : "");
    if (!b) {
      free++;
      plugs += t.p;
      if (t.wf > wmax) wmax = t.wf;
    }
  });
  $("sFree").textContent = free;
  $("sPlug").textContent = plugs;
  $("sWifi").textContent = wmax;
  var d = $("detail");
  if (!sel) {
    d.innerHTML =
      '<h2> <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMjQgMjQiPjx0aXRsZT5jbGlwYm9hcmQtbGlzdDwvdGl0bGU+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmY3YWI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMiI+PHJlY3Qgd2lkdGg9IjgiIGhlaWdodD0iNCIgeD0iOCIgeT0iMiIgcng9IjEiIHJ5PSIxIi8+PHBhdGggZD0iTTE2IDRoMmEyIDIgMCAwIDEgMiAydjE0YTIgMiAwIDAgMS0yIDJINmEyIDIgMCAwIDEtMi0yVjZhMiAyIDAgMCAxIDItMmgybTQgN2g0bS00IDVoNG0tOC01aC4wMU04IDE2aC4wMSIvPjwvZz48L3N2Zz4=" alt="clipboard-list" width="24" height="24" /> Detail Meja</h2><div class="empty">Ketuk meja hijau di denah untuk melihat fasilitasnya.</div>';
    $("calc").innerHTML =
      '<div class="empty">Pilih meja dulu untuk melihat estimasi tarif.</div>';
    return;
  }
  var lvl = sel.wf >= 100 ? "Sangat cepat" : sel.wf >= 70 ? "Cepat" : "Cukup";
  d.innerHTML =
    '<h2> <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMjQgMjQiPjx0aXRsZT5jbGlwYm9hcmQtbGlzdDwvdGl0bGU+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmY3YWI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMiI+PHJlY3Qgd2lkdGg9IjgiIGhlaWdodD0iNCIgeD0iOCIgeT0iMiIgcng9IjEiIHJ5PSIxIi8+PHBhdGggZD0iTTE2IDRoMmEyIDIgMCAwIDEgMiAydjE0YTIgMiAwIDAgMS0yIDJINmEyIDIgMCAwIDEtMi0yVjZhMiAyIDAgMCAxIDItMmgybTQgN2g0bS00IDVoNG0tOC01aC4wMU04IDE2aC4wMSIvPjwvZz48L3N2Zz4=" alt="clipboard-list" width="24" height="24" /> Meja ' +
    sel.id +
    " · " +
    sel.z +
    '</h2><div class="spec"><div><b>' +
    sel.s +
    "</b>kursi</div><div><b>🔌 " +
    sel.p +
    "</b>colokan</div><div><b>" +
    sel.wf +
    "</b>Mbps</div></div><label>Kualitas Wi-Fi: " +
    lvl +
    '</label><div class="bar"><i style="width:' +
    Math.min(100, (sel.wf / 120) * 100) +
    '%"></i></div><span class="tag">Suasana: ' +
    (sel.z === "Quiet Zone"
      ? "hening, cocok fokus"
      : sel.z === "Social Table"
        ? "ramai, cocok diskusi"
        : sel.z === "Private Booth"
          ? "privat, bisa meeting"
          : "view jendela, cahaya alami") +
    "</span>";
  var p = price(sel),
    end = S.start + S.dur;
  var h =
    '<div class="row"><span>Jadwal</span><b>' +
    S.start +
    ":00 – " +
    end +
    ':00</b></div><div class="row"><span>Paket ' +
    LBL[S.dur] +
    "</span><span>" +
    rp(p.b) +
    "</span></div>";
  if (p.sur)
    h +=
      '<div class="row"><span>Biaya zona</span><span>' +
      rp(p.sur) +
      "</span></div>";
  h +=
    '<label class="chk"><input type="checkbox" id="stu"' +
    (S.stu ? " checked" : "") +
    "> Diskon mahasiswa 10%</label>";
  if (p.disc)
    h +=
      '<div class="row"><span>Diskon</span><span>−' +
      rp(p.disc) +
      "</span></div>";
  h +=
    '<div class="row"><span>Total</span><span class="total">' +
    rp(p.tot) +
    "</span></div>";
  if (p.per > p.b + p.sur)
    h +=
      '<div class="tag">Hemat ' +
      rp(p.per - p.b - p.sur) +
      " dibanding bayar per jam</div>";
  if (S.dur >= 3) h += '<div class="tag"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMjQgMjQiPjx0aXRsZT5jb2ZmZWU8L3RpdGxlPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmN2FiNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjIiPjxwYXRoIGQ9Ik0xMSA3YzQuNDE4IDAgOCAuODk1IDggMnMtMy41ODIgMi04IDJzLTgtLjg5NS04LTJjMC0uMzU3LjM3NS0uNjkzIDEuMDMzLS45ODQiLz48cGF0aCBkPSJNMyA5djkuMzQzYzAgMS4wNjEuNDQgMi4wOCAxLjQwOSAyLjUxM0M1LjYyNCAyMS4zOTkgNy43MTEgMjIgMTEgMjJzNS4zNzctLjYwMSA2LjU5MS0xLjE0NGMuOTY4LS40MzMgMS40MDktMS40NTIgMS40MDktMi41MTNWOW0wIDFhMyAzIDAgMCAxIDMgM3YwYTMgMyAwIDAgMS0zIDN2ME03IDN2NG00LTV2Mm00IDB2MyIvPjwvZz48L3N2Zz4=" alt="coffee" width="20" height="20" /> Gratis 1 minuman</div>';
  h +=
    '<input type="text" id="nm" placeholder="Nama pemesan" style="margin-top:10px"><button class="cta" id="book">Pesan Meja ' +
    sel.id +
    "</button>";
  if (S.code)
    h +=
      '<div class="ok">✅ Berhasil! Kode booking <b>' +
      S.code +
      "</b>. Tunjukkan ke kasir saat tiba.</div>";
  $("calc").innerHTML = h;
  $("stu").onchange = function () {
    S.stu = this.checked;
    render();
  };
  // BARU: klik pesan -> tampilkan pop up QRIS (booking dikonfirmasi setelah bayar)
  $("book").onclick = function () {
    var n = $("nm").value.trim();
    if (!n) {
      $("nm").focus();
      $("nm").placeholder = "Isi nama dulu ya";
      return;
    }
    showQris(sel, n, p, end);
  };
}

// ===== QRIS (gambar statis qris.png) =====
var payTimer = null;

function closeQris() {
  clearInterval(payTimer);
  var m = $("qm");
  if (m.hidden) return;
  m.classList.add("out");
  setTimeout(function () {
    m.hidden = true;
    m.classList.remove("out");
  }, 200);
}

function showQris(sel, n, p, end) {
  $("qInfo").textContent =
    "Meja " + sel.id + " · " + S.start + ":00 – " + end + ":00";
  $("qTot").textContent = rp(p.tot);

  var left = 600; // 10 menit
  clearInterval(payTimer);
  $("qTimer").textContent = "10:00";
  payTimer = setInterval(function () {
    left--;
    var m = Math.floor(left / 60),
      s = left % 60;
    $("qTimer").textContent = m + ":" + (s < 10 ? "0" : "") + s;
    if (left <= 0) {
      closeQris();
      $("calc").innerHTML =
        '<div class="empty">Waktu pembayaran habis. Silakan pesan ulang.</div>';
    }
  }, 1000);

  $("qPaid").onclick = function () {
    closeQris();
    finishBooking(sel, n, end);
  };
  $("qCancel").onclick = closeQris;
  $("qm").hidden = false;
}

function finishBooking(sel, n, end) {
  for (var i = S.start; i < end; i++) S.booked[sel.id + i] = 1;
  S.code = "WFC-" + sel.id + "-" + Math.floor(1000 + Math.random() * 9000);
  var c = S.code;
  S.sel = null;
  render();
  $("calc").innerHTML =
    '<div class="ok">✅ Halo ' +
    n.replace(/[<>&]/g, "") +
    ", meja " +
    sel.id +
    " aman! Kode booking <b>" +
    c +
    "</b>. Tunjukkan ke kasir saat tiba.</div>";
  $("detail").innerHTML =
    '<h2><img src="https://api.iconify.design/lucide:clipboard-list.svg" alt="clipboard-list" width="24" height="24" /> Detail Meja</h2><div class="empty">Meja kini berwarna merah di denah.</div>';
}

function opts() {
  var s = $("start"),
    h = "";
  for (var i = 8; i <= 21; i++)
    if (i + S.dur <= 22)
      h +=
        '<option value="' +
        i +
        '"' +
        (i === S.start ? " selected" : "") +
        ">" +
        (i < 10 ? "0" : "") +
        i +
        ":00</option>";
  s.innerHTML = h;
}
function durs() {
  var h = "";
  [1, 2, 3, 6, 10].forEach(function (d) {
    h +=
      '<button class="chip' +
      (d === S.dur ? " on" : "") +
      '" data-d="' +
      d +
      '">' +
      LBL[d] +
      "</button>";
  });
  $("durs").innerHTML = h;
}
$("durs").onclick = function (e) {
  var b = e.target.closest(".chip");
  if (!b) return;
  S.dur = +b.dataset.d;
  if (S.start + S.dur > 22) S.start = 22 - S.dur;
  S.code = null;
  durs();
  opts();
  render();
};
$("start").onchange = function () {
  S.start = +this.value;
  S.code = null;
  render();
};
$("plug").oninput = function () {
  S.plug = +this.value;
  $("plugV").textContent = this.value;
  render();
};
$("wifi").oninput = function () {
  S.wifi = +this.value;
  $("wifiV").textContent = this.value;
  render();
};
$("theme").onclick = function () {
  var r = document.documentElement,
    d = r.dataset.theme
      ? r.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme:dark)").matches;
  r.dataset.theme = d ? "light" : "dark";
};
buildFloor();
durs();
opts();
render();