// Clone Merge
// Clone
// Implementa una función clone que, a partir de un objeto de entrada source devuelva
// un nuevo objeto con las propiedades de source :

const user = { name: 'Javier', id: 1 }

function clone(source) {
    return newArray = { ...source };
}

const cloneFlecha = source => ({ ...source });


console.log(clone(tercerArray))
console.log(cloneFlecha(tercerArray))


// Merge
// Implementa una función merge que, dados dos objetos de entrada source y target ,
// devuelva un nuevo objeto con todas las propiedades de target y de source , y en caso
// de propiedades con el mismo nombre, source sobreescribe a target .
// Por ejemplo, dados estos 2 objetos:


const a = { name: "Maria", surname: "Ibañez", country: "SPA" };
const b = { name: "Luisa", age: 31, married: true };


// el resultado de mezclar a sobre b sería:
// {name: "Maria", age: 31, married: true, surname: "Ibañez", c...

const merge = (source, target) => ({ ...target, ...source })

console.log(merge(a, b));

// TIP: Puedes usar la función “clone” del apartado A.
const mergeConClone = (source, target) => ({ ...clone(target), ...clone(source) });

console.log(mergeConClone(a, b));