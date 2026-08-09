var nilaiAwal = 1;
 while (nilaiAwal <=10){
  console.log('hello world ' + nilaiAwal + 'x');
  nilaiAwal++;
  }





  document.addEventListener('DOMContentLoaded', function() {
let totalBelanja = 0;
const keranjangBelanja = [];

function updateTampilan(){
document.getElementById('teks-total').innerText='total: Rp' + totalBelanja ;
document.getElementById('struk-pesanan').innerText= ' Pesanan: '+ keranjangBelanja;
}

const tombolBeliDaging = document.getElementById('tombol-daging');
tombolBeliDaging.addEventListener('click', function(){  
 totalBelanja = totalBelanja + 25000; 
 keranjangBelanja.push('Sandwich Daging');
 updateTampilan();

});

const tombolBeliTelur = document.getElementById('tombol-telur')
tombolBeliTelur.addEventListener('click', function(){
 totalBelanja = totalBelanja + 15000;
 keranjangBelanja.push('Sandwich-Telur');
 updateTampilan();
});
});