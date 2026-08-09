
var angka = prompt('masukkan angka :\n (cth: 1,2,3,4,5)');

switch(angka){
 case '1':
 case '2': 
 case '3':
 case '4':
 case '5':  
  alert ('anda memasukkan angka yang benar');
  break;
 case '6':
  alert ('angka yang anda masukkan melebihi 5');
   break;
 case '7':
   alert ('angka yang anda masukkan salah');
   break;  
}