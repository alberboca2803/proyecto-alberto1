// ahora hay un proyecto que hacer:
// Vamos a transferir un json hasta un documento html usando js
// Hay que disenar la web de un banco en donde se muestre:
// nombre: nombre del cliente,
// nro cuenta: numero de cuenta,
// Saldo:
// monto dólares
// monto euros
// cbu: numero cbu (no se que es cbu?)
// Me van a dar un archivo json para mostrarlos en el html
// Este es el json:
// Bien, así como lo hice antes, no quiero que lo resuelvas aún. primero voy a intentar hacerlo yo, y lo que te pido es una guía para hacer este proyecto

// Pedir el json usando la tecnica fetch:

let archivoJson;
// petición para descargar el json:
fetch("resumen.json")
// Cadena de promesas:
.then(respuesta => respuesta.json())
.then((salida) => {
    archivoJson = salida;

    let elementoTitular = document.getElementById("nombreCliente");
    elementoTitular.textContent = `Titular: ${archivoJson.titular}`;

    let elementoNroCuenta = document.getElementById("numeroCuenta");
    elementoNroCuenta.textContent = `Número de cuenta: ${archivoJson.nro_cuenta}`

    let elementoSaldoDolares = document.getElementById("saldoDolares");
    let monedaDolares = archivoJson.saldo[0].moneda;
    let montoDolares = archivoJson.saldo[0].monto;
    elementoSaldoDolares.textContent = `Monto Dólares: ${monedaDolares} ${montoDolares}`

    let elementoSaldoEuros = document.getElementById("saldoEuros");
    let monedaEuros = archivoJson.saldo[1].moneda;
    let montoEuros = archivoJson.saldo[1].monto;
    elementoSaldoEuros.textContent = `Monto Euros: ${monedaEuros} ${montoEuros}`;

    let elementoCbu = document.getElementById("numeroCbu");
    elementoCbu.textContent = `Nro CBU: ${archivoJson.cbu}`
})
.catch(function(error) {
    alert(error)
})