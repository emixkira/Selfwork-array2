let numeri = [3, 5, 10, 2, 8];


let somma = 0;


let minoriMedia = [];


let maggioriMedia = [];



// calcolo della somma

for (let i = 0; i < numeri.length; i++) {


    somma = somma + numeri[i];


}



// calcolo media

let media = somma / numeri.length;



// controllo dei valori

for (let i = 0; i < numeri.length; i++) {


    if (numeri[i] < media) {


        minoriMedia.push(numeri[i]);


    } else {


        maggioriMedia.push(numeri[i]);


    }


}



console.log("Media = " + media);


console.log("Valori minori della media:");

console.log(minoriMedia);


console.log("I valori minori della media sono " + minoriMedia.length);


console.log("I valori maggiori della media sono " + maggioriMedia.length);