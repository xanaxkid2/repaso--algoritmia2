
// La Caja Registradora - Paso 1

function calcularSubtotal(precio, cantidad) {
    return precio * cantidad
}

function obtenerPorcentajeDescuento(cantidad) {
    if (cantidad >= 10) {
        return 15;
    } else if (cantidad >= 5) {
        return 10;
    } else {
        return 0;
    }
}

function calcularTotal(precio, cantidad) {
    let subtotal = calcularSubtotal(precio, cantidad)
    let porcentaje =obtenerPorcentajeDescuento(cantidad)
    let descuento = Math.round(subtotal * porcentaje / 100)
    let base = subtotal - descuento
    return base + Math.round(base * 0.19)
}

const formatearPesos = (valor) => `$${valor}`

// Paso 2 


function validarCantidad(cantidad) {

    if (typeof cantidad !== "number") {
        throw new Error("La cantidad debe ser un número");
    }

    if (cantidad <= 0) {
        throw new Error("La cantidad debe ser mayor que 0");
    }

}

// Paso 3

function venderSeguro(precio, cantidad) {
    try {
        validarCantidad(cantidad)
        console.log(`Venta OK: ${formatearPesos(calcularTotal(precio, cantidad))}`)

    } catch (error) {
        console.log(`Venta rechazada: ${error.message}`)

    }
}

//paso 4

venderSeguro(8500, 3);
venderSeguro(2000, 6);
venderSeguro(8500, "3");
venderSeguro(8500, 0);
