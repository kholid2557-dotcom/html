var s = '';
var tinggi = 10;

for (var i = 1; i <= tinggi; i++) {
    // Membuat Spasi
    for (var j = 1; j <= tinggi - i; j++) {
        s += ' ';
    }
    // Membuat Bintang
    for (var k = 1; k <= (2 * i - 1); k++) {
        s += '*';
    }
    // Pindah Baris
    s += '\n';
}

// Menampilkan hasilnya ke layar
console.log(s);