var s ='';
var tinggi = 10;

for (var i = tinggi; i > 0 ; i--){
    for(var j = 1; j <= tinggi - 1; j++){
        s+=' ';
    }
    for(var k = 1; k <= i; k++){
        s +='*'
    }
    s+='\n'
};
console.log(s);