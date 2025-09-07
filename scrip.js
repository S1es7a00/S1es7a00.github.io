const form = document.querySelector('#emailForm')
const feedback = document.querySelector('#feedback')
const campos = [
    { id: 'Nom', regex: /^[A-ZÁÉÍÓÚÑ][a-zA-ZáéíóúÁÉÍÓÚñÑ\s.'’]{1,}$/, charRegex: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s.'’]*$/ },
    { id: 'ap', regex: /^[A-ZÁÉÍÓÚÑ][a-zA-ZáéíóúÁÉÍÓÚñÑ\s.]{1,}$/, charRegex: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s.]*$/ },
    { id: 'am', regex: /^[A-ZÁÉÍÓÚÑ][a-zA-ZáéíóúÁÉÍÓÚñÑ\s.]{1,}$/, charRegex: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s.]*$/ },
    { id: 'sexo', regex: /^(M|F)$/, charRegex: /^[MF]?$/ }, 
    { id: 'edad', regex: /^(?:1[01][0-9]|120|[1-9][0-9]?|0)$/, charRegex: /^[0-9]*$/ },
    { id: 'curp', regex: /^[A-Z]{4}\d{6}[A-Z]{6}[A-Z0-9]{1}[0-9]{1}$/, charRegex: /^[A-Z0-9]*$/ },
    { id: 'calle', regex: /^[A-ZÁÉÍÓÚÑ0-9][a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s.'’]{1,}$/, charRegex: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s.'’]*$/ },
    { id: 'numero', regex: /^(\d+[A-Z\/]{0,1}|S\/N)$/i, charRegex: /^[0-9A-Z\/]*$/ },
    { id: 'colonia', regex: /^[A-ZÁÉÍÓÚÑ0-9][a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s.'’]{1,}$/, charRegex: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s.'’]*$/ },
    { id: 'cp', regex: /^\d{5}$/, charRegex: /^[0-9]*$/ },
    { id: 'email', regex: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.com$/, charRegex: /^[a-zA-Z0-9@._-]*$/ }
]

// Función para capitalizar palabras, pero si la primera letra es ñ o Ñ, la deja en mayúscula
function capitalizarPalabrasConEnie(str) {
    return str.split(' ').map(palabra => {
        if (palabra.length === 0) return ''
        // Si la primera letra es ñ o Ñ, también la pone en mayúscula
        return palabra[0].toUpperCase() + palabra.slice(1).toLowerCase()
    }).join(' ')
}

// Validación al enviar el formulario
form.addEventListener('submit', function(e) {
    e.preventDefault() // <-- Esto evita que la página se recargue al validar
    let valido = true
    campos.forEach(campo => {
        const input = document.getElementById(campo.id)
        if (!campo.regex.test(input.value.trim())) {
            input.classList.add('input-error')
            valido = false
        } else {
            input.classList.remove('input-error')
        }
    })
    if (!valido) {
        feedback.textContent = 'Corrige los campos marcados antes de enviar.'
        feedback.className = 'error'
    } else {
        feedback.textContent = 'Todos los campos son válidos'
        feedback.className = 'success'
    }
})

// Validación en tiempo real para cada campo
campos.forEach(campo => {
    const input = document.getElementById(campo.id)
    input.addEventListener('input', function() {
        let valor = input.value
        let nuevoValor = valor
        let advertencia = ''

        if (campo.id === 'curp') {
            let letras1 = valor.slice(0, 4).replace(/[^A-Z]/g, '')
            let numeros = valor.slice(4, 10).replace(/[^0-9]/g, '')
            let letras2 = valor.slice(10, 16).replace(/[^A-Z]/g, '')
            let penultimo = valor.slice(16, 17).replace(/[^A-Z0-9]/g, '')
            let ultimo = valor.slice(17, 18).replace(/[^0-9]/g, '')
            nuevoValor = letras1 + numeros + letras2 + penultimo + ultimo

            let visual = ''
            visual += `[${(letras1 + '____').slice(0, 4)}]`
            visual += ` [${(numeros + '______').slice(0, 6)}]`
            visual += ` [${(letras2 + '______').slice(0, 6)}]`
            visual += ` [${(penultimo + '_').slice(0, 1)}]`
            visual += ` [${(ultimo + '_').slice(0, 1)}]`

            // Advertencias paso a paso
            if (letras1.length < 4) {
                advertencia = `Escribe las primeras 4 letras (solo letras mayúsculas).\nAvance: ${visual}`
            } else if (numeros.length < 6) {
                advertencia = `Ahora escribe los 6 números de tu fecha de nacimiento.\nAvance: ${visual}`
            } else if (letras2.length < 6) {
                advertencia = `Ahora escribe las siguientes 6 letras.\nAvance: ${visual}`
            } else if (penultimo.length < 1) {
                advertencia = `Falta el penúltimo carácter (letra o número).\nAvance: ${visual}`
            } else if (ultimo.length < 1) {
                advertencia = `Falta el último carácter (debe ser número).\nAvance: ${visual}`
            }
        }
        // Apartado para nombre
        else if (campo.id === 'Nom') {
            if (nuevoValor.length > 0 && !/^[A-ZÁÉÍÓÚ]/.test(nuevoValor[0])) {
                nuevoValor = ''
            } else {
                let regexResto = /[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s.'’]/g
                let resto = nuevoValor.slice(1).replace(regexResto, '')
                nuevoValor = nuevoValor[0] ? nuevoValor[0] + resto : ''
            }
            // Elimina dobles espacios
            nuevoValor = nuevoValor.replace(/\s{2,}/g, ' ')
            // Limita a un solo apóstrofe
            let apostrofeCount = (nuevoValor.match(/['’]/g) || []).length
            if (apostrofeCount > 1) {
                let firstIndex = nuevoValor.indexOf("'") !== -1 ? nuevoValor.indexOf("'") : nuevoValor.indexOf("’")
                nuevoValor = nuevoValor[0] +
                    nuevoValor.slice(1, firstIndex + 1) +
                    nuevoValor.slice(firstIndex + 1).replace(/['’]/g, '')
            }
            // No permite apóstrofe después de espacio
            nuevoValor = nuevoValor.replace(/ ['’]/g, ' ')
            // No permite puntos dobles ni punto después de espacio
            nuevoValor = nuevoValor.replace(/\.{2,}/g, '.')
            nuevoValor = nuevoValor.replace(/ \./g, ' ')
            nuevoValor = nuevoValor.replace(/'\./g, "'")
            nuevoValor = nuevoValor.replace(/’\./g, "’")
            // --- BLOQUE PUNTO ---
            let puntoIndex = nuevoValor.lastIndexOf('.')
            if (puntoIndex !== -1 && puntoIndex < nuevoValor.length - 1) {
                let despuesPunto = nuevoValor.slice(puntoIndex + 1)
                if (despuesPunto[0] !== ' ') {
                    nuevoValor = nuevoValor.slice(0, puntoIndex + 1)
                    advertencia = 'Después de un punto debe ir un espacio antes de continuar escribiendo.'
                } else {
                    let despuesEspacio = despuesPunto.slice(1)
                    if (despuesEspacio.length > 0) {
                        despuesEspacio = despuesEspacio.replace(/^(\s*)([a-záéíóúñÑ])/, (m, espacios, letra) => espacios + letra.toUpperCase())
                        nuevoValor = nuevoValor.slice(0, puntoIndex + 2) + despuesEspacio
                    }
                }
            }
            // --- BLOQUE APÓSTROFE ---
            let apostrofeIndex = Math.max(nuevoValor.lastIndexOf("'"), nuevoValor.lastIndexOf("’"))
            if (apostrofeIndex !== -1 && apostrofeIndex < nuevoValor.length - 1) {
                let despuesApostrofe = nuevoValor.slice(apostrofeIndex + 1)
                if (despuesApostrofe[0] !== ' ') {
                    nuevoValor = nuevoValor.slice(0, apostrofeIndex + 1)
                    advertencia = 'Después de un apóstrofe debe ir un espacio antes de continuar escribiendo.'
                } else {
                    let despuesEspacio = despuesApostrofe.slice(1)
                    if (despuesEspacio.length > 0) {
                        despuesEspacio = despuesEspacio.replace(/^(\s*)([a-záéíóúñÑ])/, (m, espacios, letra) => espacios + letra.toUpperCase())
                        nuevoValor = nuevoValor.slice(0, apostrofeIndex + 2) + despuesEspacio
                    }
                }
            }
            // Conversión palabra por palabra para tratar la Ñ correctamente
            nuevoValor = capitalizarPalabrasConEnie(nuevoValor)
        }
        // Apartado para calle y colonia (permitir iniciar con número o letra)
        else if (campo.id === 'calle' || campo.id === 'colonia') {
            if (nuevoValor.length > 0 && !/^[A-ZÁÉÍÓÚÑ0-9]/.test(nuevoValor[0])) {
                nuevoValor = ''
            } else {
                let regexResto = /[^a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s.'’]/g
                let resto = nuevoValor.slice(1).replace(regexResto, '')
                nuevoValor = nuevoValor[0] ? nuevoValor[0] + resto : ''
            }
            // Elimina apóstrofe después de número
            nuevoValor = nuevoValor.replace(/(\d)['’]/g, '$1')
            // Elimina dobles espacios
            nuevoValor = nuevoValor.replace(/\s{2,}/g, ' ')
            // Inserta espacio automático entre número y letra (en ambos sentidos)
            nuevoValor = nuevoValor.replace(/([0-9])([A-Za-zÁÉÍÓÚáéíóúñÑ])/g, '$1 $2')
            nuevoValor = nuevoValor.replace(/([A-Za-zÁÉÍÓÚáéíóúñÑ])([0-9])/g, '$1 $2')
            // Limita a un solo apóstrofe
            let apostrofeCount = (nuevoValor.match(/['’]/g) || []).length
            if (apostrofeCount > 1) {
                let firstIndex = nuevoValor.indexOf("'") !== -1 ? nuevoValor.indexOf("'") : nuevoValor.indexOf("’")
                nuevoValor = nuevoValor[0] +
                    nuevoValor.slice(1, firstIndex + 1) +
                    nuevoValor.slice(firstIndex + 1).replace(/['’]/g, '')
            }
            // No permite apóstrofe después de espacio
            nuevoValor = nuevoValor.replace(/ ['’]/g, ' ')
            // No permite puntos dobles ni punto después de espacio
            nuevoValor = nuevoValor.replace(/\.{2,}/g, '.')
            nuevoValor = nuevoValor.replace(/ \./g, ' ')
            nuevoValor = nuevoValor.replace(/'\./g, "'")
            nuevoValor = nuevoValor.replace(/’\./g, "’")
            // --- BLOQUE PUNTO ---
            let puntoIndex = nuevoValor.lastIndexOf('.')
            if (puntoIndex !== -1 && puntoIndex < nuevoValor.length - 1) {
                let despuesPunto = nuevoValor.slice(puntoIndex + 1)
                if (despuesPunto[0] !== ' ') {
                    nuevoValor = nuevoValor.slice(0, puntoIndex + 1)
                    advertencia = 'Después de un punto debe ir un espacio antes de continuar escribiendo.'
                } else {
                    let despuesEspacio = despuesPunto.slice(1)
                    if (despuesEspacio.length > 0) {
                        despuesEspacio = despuesEspacio.replace(/^(\s*)([a-záéíóúñÑ])/, (m, espacios, letra) => espacios + letra.toUpperCase())
                        nuevoValor = nuevoValor.slice(0, puntoIndex + 2) + despuesEspacio
                    }
                }
            }
            // --- BLOQUE APÓSTROFE ---
            let apostrofeIndex = Math.max(nuevoValor.lastIndexOf("'"), nuevoValor.lastIndexOf("’"))
            if (apostrofeIndex !== -1 && apostrofeIndex < nuevoValor.length - 1) {
                let despuesApostrofe = nuevoValor.slice(apostrofeIndex + 1)
                if (despuesApostrofe[0] !== ' ') {
                    nuevoValor = nuevoValor.slice(0, apostrofeIndex + 1)
                    advertencia = 'Después de un apóstrofe debe ir un espacio antes de continuar escribiendo.'
                } else {
                    let despuesEspacio = despuesApostrofe.slice(1)
                    if (despuesEspacio.length > 0) {
                        despuesEspacio = despuesEspacio.replace(/^(\s*)([a-záéíóúñÑ])/, (m, espacios, letra) => espacios + letra.toUpperCase())
                        nuevoValor = nuevoValor.slice(0, apostrofeIndex + 2) + despuesEspacio
                    }
                }
            }
            // Conversión palabra por palabra para tratar la Ñ correctamente
            nuevoValor = capitalizarPalabrasConEnie(nuevoValor)
        }
        // Apartado para ap
        else if (campo.id === 'ap' || campo.id === 'am') {
            if (nuevoValor.length > 0 && !/^[A-ZÁÉÍÓÚ]/.test(nuevoValor[0])) {
                nuevoValor = ''
            } else {
                let regexResto = /[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s.]/g
                let resto = nuevoValor.slice(1).replace(regexResto, '')
                nuevoValor = nuevoValor[0] ? nuevoValor[0] + resto : ''
            }
            // Elimina dobles espacios
            nuevoValor = nuevoValor.replace(/\s{2,}/g, ' ')
            // No permite puntos dobles ni punto después de espacio
            nuevoValor = nuevoValor.replace(/\.{2,}/g, '.')
            nuevoValor = nuevoValor.replace(/ \./g, ' ')
            // --- BLOQUE PUNTO ---
            let puntoIndex = nuevoValor.lastIndexOf('.')
            if (puntoIndex !== -1 && puntoIndex < nuevoValor.length - 1) {
                let despuesPunto = nuevoValor.slice(puntoIndex + 1)
                if (despuesPunto[0] !== ' ') {
                    nuevoValor = nuevoValor.slice(0, puntoIndex + 1)
                    advertencia = 'Después de un punto debe ir un espacio antes de continuar escribiendo.'
                } else {
                    let despuesEspacio = despuesPunto.slice(1)
                    if (despuesEspacio.length > 0) {
                        despuesEspacio = despuesEspacio.replace(/^(\s*)([a-záéíóúñ])/, (m, espacios, letra) => espacios + letra.toLowerCase())
                        nuevoValor = nuevoValor.slice(0, puntoIndex + 2) + despuesEspacio
                    }
                }
            }
            // Conversión palabra por palabra para tratar la Ñ correctamente
            nuevoValor = capitalizarPalabrasConEnie(nuevoValor)
        }
        // Apartado para sexo
        else if (campo.id === 'sexo') {
            nuevoValor = valor.replace(/[^MF]/g, '').toUpperCase()
            if (nuevoValor.length > 1) {
                nuevoValor = nuevoValor[0]
            }
            if (input.value !== nuevoValor) input.value = nuevoValor
        }
        // Apartado para numero
        else if (campo.id === 'numero') {
            let limpio = valor.replace(/[^0-9A-Za-z]/g, '').toUpperCase()
            if (limpio === '') {
                // Permite dejar vacío mientras el usuario edita
                nuevoValor = ''
            }
            else if (/^S\/N$/i.test(valor) || /^S\/?$/i.test(valor) || /^S$/i.test(valor)) {
                nuevoValor = valor.toUpperCase()
            }
            else if (/^[A-Z]/.test(limpio)) {
                nuevoValor = "S/N"
            } else if (/^[0-9]/.test(limpio)) {
                let match = limpio.match(/^(\d+)([A-Z]{0,1})/)
                let numeros = match && match[1] ? match[1] : ''
                let letras = match && match[2] ? match[2] : ''
                if (letras.length > 0) {
                    nuevoValor = numeros + letras
                } else {
                    nuevoValor = numeros
                }
            } else {
                nuevoValor = ''
            }
            if (input.value !== nuevoValor) input.value = nuevoValor
        }
        // Apartado para edad
        else if (campo.id === 'edad') {
            nuevoValor = valor.replace(/[^0-9]/g, '')
            if (nuevoValor.startsWith('0')) {
                nuevoValor = '0'
            } else {
                nuevoValor = nuevoValor.slice(0, 3)
                if (nuevoValor !== '' && parseInt(nuevoValor) > 120) {
                    nuevoValor = nuevoValor.slice(0, -1)
                }
            }
            if (input.value !== nuevoValor) input.value = nuevoValor
        }
        // Apartado para cp y email
        else {
            nuevoValor = ''
            for (let i = 0; i < valor.length; i++) {
                if (campo.charRegex.test(valor.slice(0, i + 1))) {
                    nuevoValor = valor.slice(0, i + 1)
                }
            }
            if (campo.id === 'cp' && nuevoValor.length > 5) {
                nuevoValor = nuevoValor.slice(0, 5)
            }
            if (campo.id === 'edad' && nuevoValor !== '' && parseInt(nuevoValor) > 120) {
                nuevoValor = '120'
            }
            // Solo permite un solo @ en email
            if (campo.id === 'email') {
                // Convierte todo a minúsculas y elimina caracteres no permitidos
                nuevoValor = valor.toLowerCase().replace(/[^a-z0-9@._-]/g, '')
                // Solo permite un solo @
                let partes = nuevoValor.split('@')
                if (partes.length > 2) {
                    nuevoValor = partes.slice(0, 2).join('@') + partes.slice(2).join('')
                }
                if (input.value !== nuevoValor) input.value = nuevoValor
            }
        }

        if (input.value !== nuevoValor) input.value = nuevoValor

        // Mostrar advertencia si existe
        if (advertencia) {
            feedback.textContent = advertencia
            feedback.className = 'error'
            input.classList.remove('input-success')
            input.classList.add('input-error')
        } else if (!campo.regex.test(input.value.trim()) || (
            // Validación extra: mínimo 3 caracteres para nombre, apellidos, calle y colonia
            (['Nom', 'ap', 'am', 'calle', 'colonia'].includes(campo.id) &&
             input.value.trim().length > 0 &&
             input.value.trim().length < 3)
        )) {
            if (campo.id !== 'edad' && campo.id !== 'numero') {
                input.classList.add('input-error')
                input.classList.remove('input-success')
            }
            if (campo.id === 'email') {
                feedback.textContent = 'El email no es válido'
                feedback.className = 'error'
            } else if (campo.id === 'Nom') {
                feedback.textContent = input.value.trim().length > 0 && input.value.trim().length < 3
                    ? 'El nombre debe tener al menos 3 caracteres'
                    : 'Ingrese un nombre válido (solo letras, inicia con mayúscula)'
                feedback.className = 'error'
            } else if (campo.id === 'ap') {
                feedback.textContent = input.value.trim().length > 0 && input.value.trim().length < 3
                    ? 'El apellido paterno debe tener al menos 3 caracteres'
                    : 'Ingrese un apellido paterno válido (solo letras, inicia con mayúscula)'
                feedback.className = 'error'
            } else if (campo.id === 'am') {
                feedback.textContent = input.value.trim().length > 0 && input.value.trim().length < 3
                    ? 'El apellido materno debe tener al menos 3 caracteres'
                    : 'Ingrese un apellido materno válido (solo letras, inicia con mayúscula)'
                feedback.className = 'error'
            } else if (campo.id === 'calle') {
                feedback.textContent = input.value.trim().length > 0 && input.value.trim().length < 3
                    ? 'La calle debe tener al menos 3 caracteres'
                    : 'Ingrese una calle válida (inicia con letra o número, solo letras y números)'
                feedback.className = 'error'
            } else if (campo.id === 'colonia') {
                feedback.textContent = input.value.trim().length > 0 && input.value.trim().length < 3
                    ? 'La colonia debe tener al menos 3 caracteres'
                    : 'Ingrese una colonia válida (inicia con letra o número, solo letras y números)'
                feedback.className = 'error'
            } else if (campo.id === 'sexo') {
                feedback.textContent = 'Ingrese "M" o "F" en mayúscula'
                feedback.className = 'error'
            } else if (campo.id === 'curp') {
                feedback.textContent = 'Ingrese una CURP válida (18 caracteres, formato oficial)'
                feedback.className = 'error'
            } else if (campo.id === 'numero') {
                feedback.textContent = 'Ingrese un número válido o "S/N"'
                feedback.className = 'error'
            } else if (campo.id === 'cp') {
                feedback.textContent = 'El código postal debe ser de 5 numeros'
                feedback.className = 'error'
            } else {
                feedback.textContent = ''
            }
        } else {
            input.classList.remove('input-error')
            input.classList.add('input-success')
            feedback.textContent = ''
        }
    })
})

// Rellenar automáticamente el campo número con 'S/N' si está vacío al perder el foco
const inputNumero = document.getElementById('numero')
inputNumero.addEventListener('blur', function() {
    if (inputNumero.value.trim() === '') {
        inputNumero.value = 'S/N'
    }
})

// Evitar avanzar si el campo anterior no es válido (excepto para "numero")
campos.forEach((campo, idx) => {
    if (campo.id === 'numero') return
    const input = document.getElementById(campo.id)
    let forzandoFoco = false
    input.addEventListener('blur', function(e) {
        if (forzandoFoco) {
            forzandoFoco = false
            return
        }
        if (!campo.regex.test(input.value.trim()) ||
            (['Nom', 'ap', 'am', 'calle', 'colonia'].includes(campo.id) &&
             input.value.trim().length > 0 &&
             input.value.trim().length < 3)
        ) {
            input.classList.add('input-error')
            input.classList.remove('input-success')
            feedback.textContent = 'Debes completar correctamente este campo antes de continuar.'
            feedback.className = 'error'
            forzandoFoco = true
            setTimeout(() => input.focus(), 10)
        } else {
            input.classList.remove('input-error')
            input.classList.add('input-success')
            feedback.textContent = ''
            feedback.className = ''
        }
    })
})

// Validación de enfoque: al hacer foco en un campo, verifica si el campo anterior es válido
form.addEventListener('focusin', function(e) {
    // Busca el campo que tenía el foco antes
    const active = document.activeElement
    // Busca el índice del campo activo
    const idx = campos.findIndex(c => c.id === active.id)
    // Si el campo anterior existe y no es "numero"
    if (idx > 0 && campos[idx - 1].id !== 'numero') {
        const anterior = document.getElementById(campos[idx - 1].id)
        const campoAnterior = campos[idx - 1]
        if (!campoAnterior.regex.test(anterior.value.trim()) ||
            (['Nom', 'ap', 'am', 'calle', 'colonia'].includes(campoAnterior.id) &&
             anterior.value.trim().length > 0 &&
             anterior.value.trim().length < 3)
        ) {
            anterior.classList.add('input-error')
            anterior.classList.remove('input-success')
            feedback.textContent = 'Debes completar correctamente este campo antes de continuar.'
            feedback.className = 'error'
            setTimeout(() => anterior.focus(), 10)
        }
    }
})
