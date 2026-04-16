console.log("************** DELIVERABLE 01 *********************");
// 2. Concat

// Implementa una función concat (inmutable) tal que, dados 2 arrays como entrada,
// devuelva la concatenación de ambos. Uঞliza rest / spread operators.

const primerArray = ["uno", "dos", "tres", "cuatro", "cinco"];
const segundoArray = [6, 7, 8, 9, 10];

const concat = (a, b) => {
    const newArray = [...a, ...b];
    return newArray;
};

const concatCorto = (a, b) => [...a, ...b];

console.log(concat(primerArray, segundoArray));
console.log(concatCorto(primerArray, segundoArray));


// Opcional
// Implementa una versión del ejercicio anterior donde se acepten múltiples arrays de
// entrada (más de 2).

// const primerArray = ["uno", "dos", "tres", "cuatro", "cinco"];
// const segundoArray = [6, 7, 8, 9, 10];
const tercerArray = ["eleven", "twelve"];

function concatMultiple(...objArrays) {
    let newArray = [];
    for (const objArray of objArrays) {
        newArray = [...newArray, ...objArray]
    }
    return newArray;
}

function concatMultipleObsoleto() {
    let newArray = [];
    for (const objArray of arguments) {
        newArray = [...newArray, ...objArray]
    }
    return newArray;
}

concatMultiple(primerArray, segundoArray, tercerArray);
concatMultipleObsoleto(primerArray, segundoArray, tercerArray);


