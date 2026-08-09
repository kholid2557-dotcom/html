//segitiga siku rata kanan 

var s='';
var tinggi = 10;

for ( var i = 1; i <= tinggi; i++) {
    for(var j = 1; j <= tinggi - i; j++){
        s += ' ';
    }
    for (var k = 1; k <= i; k++){
        s += '*';
    }
    s += '\n';
}
console.log(s)

