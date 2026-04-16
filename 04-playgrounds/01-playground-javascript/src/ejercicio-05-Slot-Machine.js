// 5. Slot Machine

// El objetivo de este ejercicio es crear una máquina tragaperras utilizando clases donde
// cada vez que juguemos insertemos una moneda. Cada máquina tragaperras (instancia)
// tendrá un contador de monedas que automáticamente se irá incrementando conforme
// vayamos jugando.
// Cuando se llame al método play el número de monedas se debe incrementar de forma
// automática y debe generar tres booleanos aleatorios que representarán el estado de las
// 3 ruletas. El usuario habrá ganado en caso de que los tres booleanos sean true , y por
// tanto deberá mostrarse por consola el mensaje:



"use strict";
const listImg = [
    { fresa: '🍓' },
    { limon: '🍋' },
    { platano: '🍌' },
];
let isWinner = false;

const monedas = () => {
    let j = 0;
    return () => ++j;
};

const createCounter = () => {
    let i = 0;
    return () => ++i;
};
let countFn = createCounter();
let monedasFn = monedas();

const generarPremio = () => {
    const premios = [];
    for (let i = 0; i < 3; i++) {
        const numeroAleatorio = Math.floor(Math.random() * 10);
        const isPar = numeroAleatorio % 2;
        premios.push(isPar === 0);
    }
    return premios;
};

const comprobarPremio = (premios) => {
    return premios.every((premio) => premio === true);
};

const getEmoji = (ganador) => {
    if (ganador) {
        return listImg[0].fresa;
    } else {
        const randomLoss = Math.random();
        return randomLoss < 0.5 ? listImg[1].limon : listImg[2].platano;
    }
}
const play = () => {

    let cantidadMonedas = monedasFn();

    const resultados = generarPremio();

    isWinner = comprobarPremio(resultados);

    const mensajeRuletas = resultados.map(r => getEmoji(r)).join(" ");
    if (isWinner) {
        console.log(`🎰 ${mensajeRuletas} -> ¡ENHORABUENA! Has ganado. Total monedas ganadas: 💲 ${cantidadMonedas}`);
        monedasFn = monedas();
    }
    else {
        console.log(`🎰 ${mensajeRuletas} -> Mala suerte. Total monedas insertadas: 💲 ${cantidadMonedas}`);
    }

    if (countFn() === 10) {
        countFn = createCounter();
        return 'Game Over';
    }
    else {
        return play();
    }
};

console.log(play());
