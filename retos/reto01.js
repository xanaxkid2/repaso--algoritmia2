
//Paso 01 - variables

const nombre = "Cuaderno argollado"
const precio = 8500
let stock = 12
const disponible = true

//Paso 02 - Ficha

console.log(`Nombre Producto :  ${nombre} \n Precio : $${precio} \n Stock: ${stock} und's `)

//Paso 03 - Tipos

console.log(`typeof nombre : ${typeof(nombre)} \n typeof precio : ${typeof(precio)} \n typeof disponible : ${typeof(disponible)}`)

//Paso 04 - La Cuenta

const cantidad = 3

let subtotal = precio * cantidad
let iva = Math.round(subtotal * 0.19)
let total = subtotal + iva

console.log(`Subtotal : $${subtotal} \n IVA: $${iva} \n Total : ${total}`)

//Paso 05 - Actualizar Stock

stock -= cantidad
console.log(`Stock despues de la venta : ${stock}`)

//Paso 06 - Cajas

 let cajas = stock / 5
 let totalcajas = Math.floor(cajas)

 console.log(`Cajas Completas :  ${totalcajas}`)

 let sueltos = stock % 5

 console.log(`Cuadernos Sueltos : ${sueltos}`)

 //Paso 07 - Logica

 const esClienteFrecuente = true

 let envioGratis 

 if(total >= 50000 || esClienteFrecuente === true ){
    envioGratis = true
    
 }else{
    envioGratis = false
 }

 console.log(`¿Envio Gratis? ${envioGratis}`)

 //Paso 08 -predice

 const suma = "5" + 3

 //  se van a concatenar por lo que el resultado sera "53"

const multi = "5" * 3

//  la multiplicacion cambia el string a numero por lo que sera "15"

const igual = 8500 === "8500"

// va a dar false ya que el tipo de dato es diferente

console.log(`"5" + 3 -> ${suma}`)

console.log(`"5" * 3 -> ${multi}`)

console.log(`8500 === "8500" -> ${igual}`)







