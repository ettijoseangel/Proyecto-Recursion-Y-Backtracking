// Lista de regalos
const gifts = ["Muñeca", "Carro de juguete", "Rompecabezas", "Lego", "Pelota"];

// Función para que busque recursivamente el regalo en la lista
function findGift(gifts, giftName, index = 0) {
    // Caso base: Si llegamos al final de la lista,
    if (index === gifts.length) {
        // el regalo no existe
        return `${giftName} no está en la lista.`;
    }
    // Caso base: Si el elemento actual coincide con el nombre buscado,
    if (gifts[index] === giftName ){
        // devolvemos su posición
        return `${giftName} está en la posición ${index}`;
    }
    // Si no se cumple lo anterior, buscamos en la siguiente posición
    // a través de una llamada recursiva
    return findGift(gifts, giftName, index + 1);
}
// Casos de ejemplo:
// Llama a la función con los datos de entrada y muestra el resultado en la consola.
// Llama a la función y prueba con diferentes regalos
let giftToFind = "Lego";
console.log(findGift(gifts, giftToFind));
// Salida esperada:
// "Lego está en la posición 3."
console.log('******************');

// Caso cuando el regalo no está en la lista
giftToFind = "Camión";
console.log(findGift(gifts, giftToFind));
// Salida esperada:
// "Camión no está en la lista."