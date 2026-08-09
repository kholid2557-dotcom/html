var s = '';
var tinggi = 10

for (var i = 1; i <= tinggi; i++){ // mengontrol baris apakah bergerak maju (seperti kebaawah tambah banyak/sedikit) atau mundur
    for ( var j = 0 ; j < tinggi -i ; j++){ //mengontrol jumlah spasi dri yang awalnya 10 dari var i menjadi spasi yang berkurang ,dari 10 ke 1 lewat var tinggi - i    
        s +=' '; // action yang menjadi spasi dri loop diatasnya
    }
    for(var k = 0; k < i; k++){// mengontrol jumlah bintang k itu 0; k lebih kecil dari var i 
        s+='*'// action yang mencetak bintang dri spasi loop diatasnya
    }
    s += "\n";// action enter atau pindah baris
};
console.log(s)

