var s ='';
var tinggi = 10;

for(var i = tinggi; i > 0 ; i--){//seperti menghitung mundur
    for(var j = 0; j < i; j++){
        s+='*';
    }
    s+='\n'
}
console.log(s);