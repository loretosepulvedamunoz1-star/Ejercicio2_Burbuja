// Mensaje inicial
window.alert("Ingrese 3 números.");

// Paso 1: Crear lista vacía y pedir 3 números
let lista = [];
for (let i = 0; i < 3; i++) {
    let contador = i + 1;
    let num = parseFloat(prompt("Ingrese número " + contador + ":"));
    lista.push(num);
}

// Paso 2: Ordenamiento Burbuja con do-while
let n;
do {
    n = 0;
    for (let i = 1; i < lista.length; i++) {
        if (lista[i - 1] > lista[i]) {
            let temp = lista[i - 1];
            lista[i - 1] = lista[i];
            lista[i] = temp;
            n = i;
        }
    }
} while (n != 0);

// Paso 3: Mostrar resultados
if (lista[0] == lista[lista.length - 1]) {
    document.write("Los 3 números son iguales");
} else {
    document.write("El menor de los números que ingresaste es " + lista[0]);
    document.write("<br/>El mayor de los números que ingresaste es " + lista[lista.length - 1]);
}