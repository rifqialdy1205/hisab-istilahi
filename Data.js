const BULAN_HIJRI=["Muharram","Safar","Rabiul Awal","Rabiul Akhir","Jumadil Awal","Jumadil Akhir","Rajab","Syakban","Ramadhan","Syawal","Dzulqodah","Dzulhijjah"];
const BULAN_MASEHI=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const NAMA_HARI=["Sabtu","Ahad","Senin","Selasa","Rabu","Kamis","Jumat"];
const NAMA_PASARAN=["Kliwon","Legi","Pahing","Pon","Wage","Kliwon"];
const DAFTAR_KABISAH=[2,5,7,10,13,16,18,21,24,26,29];

function isKabH(y){return DAFTAR_KABISAH.includes(y%30);}
function umurBulanH(y,m){ if(m==12) return isKabH(y)?30:29; return m%2==1?30:29; }
function isKabM(y){ return (y%400==0) || (y%4==0 && y%100!=0); }
function umurBulanM(y,m){ if(m==2) return isKabM(y)?29:28; return [1,3,5,7,8,10,12].includes(m)?31:30; }
function bungkus(judul,isi){ return `<details class="penjelasan"><summary>📖 ${judul} — Klik untuk buka</summary><div class="isi">${isi}</div></details>`; }
function patokanBox(){ return `<div class="langkah" style="background:#fff6d6"><b>📌 PATOKAN:</b><br><b>Hijriyah:</b> Kabisah = <b>355 hari</b>, Dzulhijjah <b>30 hari</b> | Basitoh = <b>354 hari</b>, Dzulhijjah <b>29 hari</b><br><b>Masehi:</b> Kabisah = <b>366 hari</b>, Februari <b>29 hari</b> | Basitoh = <b>365 hari</b>, Februari <b>28 hari</b></div>`; }

// HITUNG HIJRIYAH
function hitungHijri(y){
  let tam=y-1, q=Math.floor(tam/30), r=tam%30;
  let jmlK=DAFTAR_KABISAH.filter(k=>k<=r).length, jmlB=r-jmlK;
  let jHari=q*5+jmlK*5+jmlB*4, sisaHari=jHari%7;
  let jPas=q*1+jmlB*4, sisaPas=jPas%5;
  return {tam,q,r,jmlK,jmlB,jHari,sisaHari,hari:NAMA_HARI[sisaHari],jPas,sisaPas,pasaran:NAMA_PASARAN[sisaPas]};
}
// HITUNG MASEHI
function hitungMasehi(y){
  let tam=y-1, a=Math.floor(tam/400), r400=tam%400, b=Math.floor(r400/100), r100=r400%100, c=Math.floor(r100/4), r4=r100%4;
  let jHari=a*7+b*5+c*5+r4+2, sisaHari=jHari%7;
  let jPas=a*2+b*4+c*1+r4*5+2, sisaPas=jPas%5;
  return {tam,a,r400,b,r100,c,r4,jHari,sisaHari,hari:NAMA_HARI[sisaHari],jPas,sisaPas,pasaran:NAMA_PASARAN[sisaPas]};
}
// KONVERSI DENGAN ASAL AROBI - TANPA JD
function hitungKonversi(y,m,d){
  let tam=y-1, q=Math.floor(tam/30), r=tam%30;
  let jmlK=DAFTAR_KABISAH.filter(k=>k<=r).length, jmlB=r-jmlK;
  let kali30=q*10631, kaliK=jmlK*355, kaliB=jmlB*354;
  let hariDalamTahun=0; for(let i=1;i<m;i++) hariDalamTahun+=umurBulanH(y,i); hariDalamTahun+=d;
  let asal=kali30+kaliK+kaliB+hariDalamTahun;
  let total=asal+227014, bagi=total/365.2425;
  let tahunM=Math.floor(bagi)+1;
  let sisaTotal=total-(tahunM-1)*365.2425;
  let bulat=Math.floor(sisaTotal), pecahan=sisaTotal-bulat;
  let tambah = (isKabM(tahunM) && bulat>59);
  let hariKe = bulat + (tambah?1:0);
  if(hariKe<=0){ tahunM--; hariKe += isKabM(tahunM)?366:365; }
  // Hari ke-... dari 1 Januari diubah jadi tanggal
  let sisaHari=hariKe, blnM=1;
  while(true){ let um=umurBulanM(tahunM,blnM); if(sisaHari<=um) break; sisaHari-=um; blnM++; }
  return {tam,q,r,jmlK,jmlB,kali30,kaliK,kaliB,hariDalamTahun,asal,total,bagi,tahunM,sisaTotal,bulat,pecahan,tambah,hariKe,tglM:sisaHari,blnM,hasil:`${sisaHari} ${BULAN_MASEHI[blnM-1]} ${tahunM} M`};
}

// 1. CARI TAHUN HIJRIYAH
function cariTahun(){
  let y=parseInt(document.getElementById('inputTahun').value); if(!y){alert("Isi tahun dulu");return;}
  let kab=isKabH(y), h=hitungHijri(y);
  let html=`<div class="kotak"><h3>Tahun ${y} H</h3><div class="hasil-besar">${kab?"KABISAH — 355 Hari":"BASITOH — 354 Hari"}<br><small style="font-size:14px">1 Muharram ${y} H masuk: ${h.hari} ${h.pasaran}</small></div><table><tr><th>Bulan</th><th>Umur</th></tr>`;
  for(let m=1;m<=12;m++) html+=`<tr><td>${BULAN_HIJRI[m-1]}</td><td>${umurBulanH(y,m)} hari</td></tr>`;
  html+=`</table></div>`;
  html+=bungkus("Kenapa Hasilnya Begini?", patokanBox()+
  `<div class="langkah"><b>1. Rumus Kenapa ${kab?"KABISAH":"BASITOH"}</b><br>${y} ÷ 30 = ${Math.floor(y/30)} sisa ${y%30}<br>Sisa ${y%30} ${kab?"MASUK":"GAK MASUK"} daftar Kabisah (2,5,7,10,13,16,18,21,24,26,29)<br>Jadi ${y} H = <b>${kab?"KABISAH, 355 hari, Dzulhijjah 30 hari":"BASITOH, 354 hari, Dzulhijjah 29 hari"}</b></div>
  <div class="langkah"><b>2. Rumus Kenapa Hari Masuknya Hari ${h.hari}</b><br>Tahun Tam = ${y} - 1 = ${h.tam}<br>${h.tam} ÷ 30 = ${h.q} sisa ${h.r}<br>${h.q} × 5 = ${h.q*5}<br>Kabisah dari sisa ${h.r} = ${h.jmlK} → ${h.jmlK} × 5 = ${h.jmlK*5}<br>Basitoh dari sisa ${h.r} = ${h.jmlB} → ${h.jmlB} × 4 = ${h.jmlB*4}<br>Jumlah = ${h.jHari}<br>${h.jHari} ÷ 7 = ${Math.floor(h.jHari/7)} sisa <b>${h.sisaHari}</b><br>Sisa dari Sabtu: 0=Sabtu, 1=Ahad, 2=Senin, 3=Selasa, 4=Rabu, 5=Kamis, 6=Jumat<br>Jadi 1 Muharram ${y} H = <b>${h.hari}</b></div>
  <div class="langkah"><b>3. Rumus Kenapa Pasarannya ${h.pasaran}</b><br>Tahun Tam ÷ 30<br>${h.tam} ÷ 30 = ${h.q} sisa ${h.r}<br>Hasil pembagian × 1 → ${h.q} × 1 = ${h.q}<br>Basitohnya × 4 → ${h.jmlB} × 4 = ${h.jmlB*4}<br>Jumlahkan: ${h.q} + ${h.jmlB*4} = ${h.jPas}<br>${h.jPas} ÷ 5 = ${Math.floor(h.jPas/5)} sisa <b>${h.sisaPas}</b><br>Sisa dari Kliwon: 0=Kliwon, 1=Legi, 2=Pahing, 3=Pon, 4=Wage, 5=Kliwon lagi<br>Jadi pasarannya = <b>${h.pasaran}</b></div>`);
  document.getElementById('hasilTahun').innerHTML=html;
}

// 2. KALENDER - KOLOM 3 PAKE ASAL AROBI JUGA
function tampilKalender(){
  let y=parseInt(document.getElementById('inputTahunKal').value), m=parseInt(document.getElementById('inputBulanKal').value);
  if(!y){alert("Isi tahun dulu");return;}
  let u=umurBulanH(y,m), h1=hitungHijri(y);
  // Hari & pasaran tanggal 1 bulan ini: maju dari 1 Muharram
  let tambahHari=0; for(let i=1;i<m;i++) tambahHari+=umurBulanH(y,i);
  // Kita hitung hari 1 Muharram sebagai patokan, lalu tambah
  let idxHari = (h1.sisaHari + tambahHari) % 7;
  let idxPas = (h1.sisaPas + tambahHari) % 5;
  let k1=hitungKonversi(y,m,1);
  let html=`<div class="kotak"><h3>${BULAN_HIJRI[m-1]} ${y} H — ${u} Hari</h3><p style="text-align:center;font-size:13px">Bertepatan mulai ${k1.hasil}</p><table><tr><th>Tgl Hijriyah</th><th>Hari & Pasaran</th><th>Bertepatan Masehi</th></tr>`;
  for(let d=1; d<=u; d++){
    let hari=NAMA_HARI[(idxHari+d-1)%7], pas=NAMA_PASARAN[(idxPas+d-1)%5];
    let kv=hitungKonversi(y,m,d);
    html+=`<tr><td>${d} ${BULAN_HIJRI[m-1]}</td><td>${hari} ${pas}</td><td>${kv.hasil}</td></tr>`;
  }
  html+=`</table></div>`;
  html+=bungkus("Kenapa Kalender Ini Begini?", patokanBox()+
  `<div class="langkah"><b>1. Umur Bulan</b><br>${m==12?`Dzulhijjah ngikutin tahun. Tahun ${y} H ${isKabH(y)?"KABISAH, jadi 30 hari":"BASITOH, jadi 29 hari"}.`:`Bulan ganjil 30 hari, genap 29 hari. Bulan ke-${m} ${m%2==1?"ganjil":"genap"}, jadi ${u} hari.`}</div>
  <div class="langkah"><b>2. Hari & Pasaran</b><br>1 Muharram ${y} H itu ${h1.hari} ${h1.pasaran} (dari rumus di atas). Dari situ tambah ${tambahHari} hari sampai ke 1 ${BULAN_HIJRI[m-1]}, lalu maju 1 hari terus.</div>
  <div class="langkah"><b>3. Bertepatan Masehi</b><br>Tiap tanggal dihitung Asal Arobi-nya sendiri-sendiri (rumus di Konversi), baru diubah ke Masehi. Makanya kolom ke-3 ketemu.</div>`);
  document.getElementById('kalender').innerHTML=html;
}

// 3. CARI TAHUN MASEHI
function cariTahunMasehi(){
  let y=parseInt(document.getElementById('inputTahunM').value); if(!y){alert("Isi tahun dulu");return;}
  let kab=isKabM(y), h=hitungMasehi(y);
  let kategori = y%400==0 ? "Masuk Kabisah pertama: dapat dibagi 400 tanpa sisa." : (y%4==0 && y%100!=0) ? "Masuk Kabisah kedua: tidak dapat dibagi 400, tapi dapat dibagi 4 tanpa sisa, dan tidak dapat dibagi 100." : (y%4!=0) ? "Masuk Basitoh pertama: tidak dapat dibagi 400 dan tidak dapat dibagi 4." : "Masuk Basitoh kedua: tidak dapat dibagi 400, tapi dapat dibagi 4 dan dapat dibagi 100.";
  let html=`<div class="kotak"><h3>Tahun ${y} M</h3><div class="hasil-besar">${kab?"KABISAH — 366 Hari, Februari 29 Hari":"BASITOH — 365 Hari, Februari 28 Hari"}<br><small style="font-size:14px">1 Januari ${y} M masuk: ${h.hari} ${h.pasaran}</small></div><table><tr><th>Bulan</th><th>Umur</th></tr>`;
  for(let m=1;m<=12;m++) html+=`<tr><td>${BULAN_MASEHI[m-1]}</td><td>${umurBulanM(y,m)} hari</td></tr>`;
  html+=`</table></div>`;
  html+=bungkus("Kenapa Hasilnya Begini?", patokanBox()+
  `<div class="langkah"><b>1. Mengapa ${kab?"KABISAH":"BASITOH"}</b><br><b>Kabisah:</b> (1) dapat dibagi 400 tanpa sisa, (2) tidak dapat dibagi 400, tapi dapat dibagi 4 tanpa sisa, dan tidak dapat dibagi 100.<br><b>Basitoh:</b> (1) tidak dapat dibagi 400 dan tidak dapat dibagi 4, (2) tidak dapat dibagi 400, tapi dapat dibagi 4 dan dapat dibagi 100.<br>Tahun ${y} M: ÷ 400 sisa ${y%400}, ÷ 4 sisa ${y%4}, ÷ 100 sisa ${y%100}<br><b>${kategori}</b><br>Jadi ${y} M = <b>${kab?"KABISAH, 366 hari, Februari 29 hari":"BASITOH, 365 hari, Februari 28 hari"}</b></div>
  <div class="langkah"><b>2. Mengapa Hari Masuknya Hari ${h.hari}</b><br>Tahun Tam = ${y} - 1 = ${h.tam}<br>${h.tam} ÷ 400 = ${h.a} sisa ${h.r400}<br>Sisa 400 ÷ 100 → ${h.r400} ÷ 100 = ${h.b} sisa ${h.r100}<br>Sisa 100 ÷ 4 → ${h.r100} ÷ 4 = ${h.c} sisa ${h.r4}<br>Hasil 400 × 7 → ${h.a} × 7 = ${h.a*7}<br>Hasil 100 × 5 → ${h.b} × 5 = ${h.b*5}<br>Hasil 4 × 5 → ${h.c} × 5 = ${h.c*5}<br>Jumlah = ${h.a*7} + ${h.b*5} + ${h.c*5} + ${h.r4} + 2 = <b>${h.jHari}</b><br>${h.jHari} ÷ 7 = ${Math.floor(h.jHari/7)} sisa <b>${h.sisaHari}</b><br>Sisa dari Sabtu: 0=Sabtu, 1=Ahad, 2=Senin, 3=Selasa, 4=Rabu, 5=Kamis, 6=Jumat<br>Jadi 1 Januari ${y} M = <b>${h.hari}</b></div>
  <div class="langkah"><b>3. Mengapa Pasarannya ${h.pasaran}</b><br>Tahun Tam = ${h.tam}<br>${h.tam} ÷ 400 = ${h.a} sisa ${h.r400}<br>${h.r400} ÷ 100 = ${h.b} sisa ${h.r100}<br>${h.r100} ÷ 4 = ${h.c} sisa ${h.r4}<br>Hasil 400 × 2 → ${h.a} × 2 = ${h.a*2}<br>Hasil 100 × 4 → ${h.b} × 4 = ${h.b*4}<br>Hasil 4 × 1 → ${h.c} × 1 = ${h.c}<br>Sisa 4 × 5 → ${h.r4} × 5 = ${h.r4*5}<br>Jumlah + 2 = ${h.a*2} + ${h.b*4} + ${h.c} + ${h.r4*5} + 2 = <b>${h.jPas}</b><br>${h.jPas} ÷ 5 = ${Math.floor(h.jPas/5)} sisa <b>${h.sisaPas}</b><br>Sisa dari Kliwon: 0=Kliwon, 1=Legi, 2=Pahing, 3=Pon, 4=Wage, 5=Kliwon lagi<br>Jadi pasarannya = <b>${h.pasaran}</b></div>`);
  document.getElementById('hasilTahunM').innerHTML=html;
}

// 4. KONVERSI
function konversi(){
  let d=parseInt(document.getElementById('inputTglKonv').value), m=parseInt(document.getElementById('inputBulanKonv').value), y=parseInt(document.getElementById('inputTahunKonv').value);
  if(!d||!y){alert("Isi tanggal & tahun dulu");return;}
  let k=hitungKonversi(y,m,d);
  document.getElementById('hasilKonversi').innerHTML=`<div class="kotak"><h3>Hasil Konversi</h3><div class="hasil-besar">${d} ${BULAN_HIJRI[m-1]} ${y} H<br>=<br>${k.hasil}</div></div>`;
  document.getElementById('hasilKonversi').innerHTML+=bungkus("Kenapa Konversinya Begini?", patokanBox()+
  `<div class="langkah"><b>1. Cari Asal Arobi</b><br>Tahun Tam = ${y} - 1 = ${k.tam}<br>${k.tam} ÷ 30 = ${k.q} sisa ${k.r}<br>Hasil 30 × 10631 → ${k.q} × 10631 = <b>${k.kali30}</b><br>Sisa ${k.r}: Kabisahnya ${k.jmlK} → ${k.jmlK} × 355 = <b>${k.kaliK}</b><br>Sisa ${k.r}: Basitohnya ${k.jmlB} → ${k.jmlB} × 354 = <b>${k.kaliB}</b><br>Jumlah hari dari 1 Muharram sampai ${d} ${BULAN_HIJRI[m-1]} ${y} H = <b>${k.hariDalamTahun} hari</b><br>Asal Arobi = ${k.kali30} + ${k.kaliK} + ${k.kaliB} + ${k.hariDalamTahun} = <b>${k.asal}</b></div>
  <div class="langkah"><b>2. Asal Arobi ke Masehi</b><br>Asal Arobi ${k.asal} + 227014 = <b>${k.total}</b><br>${k.total} ÷ 365.2425 = ${k.bagi.toFixed(4)}<br>Hasil pembagiannya = Tahunnya → <b>${k.tahunM} M</b><br>Sisanya = ${k.sisaTotal.toFixed(4)} hari, bulatnya ${k.bulat} hari, pecahannya ${k.pecahan.toFixed(4)}<br><b>Aturan Pecahan:</b> Pecahan dibulatkan jadi 1 (ditambah 1), jika tahun Masehi yang tersisa itu KABISAH dan hari-hari bulatnya lebih dari 59. Kalau tidak, jangan ditambah.<br>Tahun ${k.tahunM} M itu ${isKabM(k.tahunM)?"KABISAH":"BASITOH"} dan hari bulatnya ${k.bulat} ${k.bulat>59?"(> 59)":"(≤ 59)"} → ${k.tambah?"MAKA DITAMBAH 1, jadi hari ke-"+k.hariKe:"MAKA TIDAK DITAMBAH, tetap hari ke-"+k.hariKe}<br>Hari ke-${k.hariKe} dihitung dari 1 Januari ${k.tahunM} M sampai habis, bertepatan pada <b>${k.hasil}</b>.</div>`);
}
