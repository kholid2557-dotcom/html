document.addEventListener('DOMContentLoaded', function() {
    let totalBelanja = 0;
    const keranjangBelanja = [];

    function updateTampilan() {
        document.getElementById('teks-total').innerText = 'Total: Rp ' + totalBelanja.toLocaleString('id-ID');
        
    
        if (keranjangBelanja.length > 0) {
            document.getElementById('struk-pesanan').innerText = 'Pesanan: ' + keranjangBelanja.join(', ');
        } else {
            document.getElementById('struk-pesanan').innerText = 'Belum ada pesanan...';
        }
    }

    // Fungsi untuk Daging
    document.getElementById('tombol-daging').addEventListener('click', function() {
        totalBelanja += 25000;
        keranjangBelanja.push('Sandwich Daging');
        updateTampilan();
    });

    // Fungsi untuk Ayam (INI YANG TADI HILANG)
    document.getElementById('tombol-ayam').addEventListener('click', function() {
        totalBelanja += 20000;
        keranjangBelanja.push('Sandwich Ayam');
        updateTampilan();
    });

    // Fungsi untuk Telur
    document.getElementById('tombol-telur').addEventListener('click', function() {
        totalBelanja += 15000;
        keranjangBelanja.push('Sandwich Telur');
        updateTampilan();
    });

    document.getElementById('tombol-kadal').addEventListener('click', function() {
        totalBelanja += 5000;
        keranjangBelanja.push('Sandwich Kadal');
        updateTampilan();
    });






    // Fitur Bayar (Opsional: Reset setelah bayar)
    document.getElementById('tombol-bayar').addEventListener('click', function() {
        if (totalBelanja > 0) {
            alert('Terima kasih! Total pembayaran: Rp ' + totalBelanja.toLocaleString('id-ID'));
            
            totalBelanja = 0;
            keranjangBelanja.length = 0;
            updateTampilan();
        } else {
            alert('Keranjang masih kosong!');
        }
    });
});















































































