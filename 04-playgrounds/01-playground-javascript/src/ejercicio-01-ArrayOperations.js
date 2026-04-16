console.log("This is your playground, experiment with JS code and check the console");

// 1. Array operations
// Head
// Implementa una función head (inmutable), tal que, dado un array como entrada extraiga y devuelva su primer elemento. Utiliza destructuring.

const myArrayString = ["uno", "dos", "tres"]
const myArrayNum = [1, 2, 3, 4, 5];

const head = ([primero]) => {
    return primero;
};

console.log(head(myArrayString));
console.log(head(myArrayNum));

const headOtro = (arrayParam) => {
    const [primero] = arrayParam
    return primero;
};

console.log(headOtro(myArrayString));
console.log(headOtro(myArrayNum));


// Tail    *************************************
// Implementa una función tail (inmutable), tal que, dado un array como entrada devuelta todos menos el primer elemento. Utiliza rest operator.

//const myArrayString = ["uno", "dos", "tres"]
const tail = ([_first, ...colaArray]) => {
    return colaArray;
};

const tailFlecha = ([_first, ...colaArray]) => colaArray;

console.log(tail(myArrayString));
console.log(tailFlecha(myArrayString));


// Init   *************************************
// Implementa una función init (inmutable), tal que, dado un array como entrada devuelva todos los elementos menos el último. Utiliza los métodos que ofrece Array.prototype.

// const myArrayString = ["uno", "dos", "tres"]
const init = (arrayParam) => arrayParam.slice(0, -1);

init(myArrayString);


// Last   *************************************
// Implementa una función last (inmutable), tal que, dado un array como entrada devuelva el último elemento.

// const myArrayString = ["uno", "dos", "tres"]
const last = (arrayParam) => {
    return arrayParam[arrayParam.length - 1];
};

console.log(last(myArrayString));

const lastMejorado = (arrayParam) => arrayParam.at(-1);
console.log(lastMejorado(myArrayString));