const numeros = [10, 15, 20, 25, 30];

const maiorQueVinte = numeros.filter(function(num){
    return num > 20;
})
console.log(maiorQueVinte);

const maiorQueDez = numeros.filter(num => num > 10)
console.log(maiorQueDez);