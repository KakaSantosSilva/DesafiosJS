
const entrada = [8,5,3,4,1,10,8,-5,12];

let i = 0;

function gets(){
    const valor = entrada[i]
    i++
    return valor;
}

function print(texto){
    console.log(texto)
}

module.exports = {gets, print}

