//Zaizar Velasco Mauricio 2I

//Este evento se encarga de asegurar que el DOM este cargado correctamente para poder realizar las referencias
document.addEventListener('DOMContentLoaded', () => {
  // Referencias a elementos del DOM
  const nombre = document.getElementById('nombre');
  const edad = document.getElementById('edad');
  const correo = document.getElementById('correo');
  const registrarBtn = document.getElementById('registrarBtn');
  const borrarBtn = document.getElementById('borrarBtn');
  const registroContainer = document.getElementById('registroContainer');
  const registroBody = document.getElementById('registroBody');

  //Valida que los campos obligatorios tengan contenido
  function validarCampos() {
    //Se retorna true según si al limpiar los espacios de la cadena de texto el resultado no es un string vacio de lo contrario se regresa un false
    return nombre.value.trim() !== '' && edad.value.trim() !== '' && correo.value.trim() !== '';
  }

  //Valida que el correo tenga un formato aceptable
  function validarCorreo() {
    //Se limpian los espacios del correo agregado
    const valor = correo.value.trim();
    //Expresión regular básica para validar formato de correo electrónico
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(valor);
  }

  // Valida que la edad tenga solo dígitos (sin signos ni letras)
  function validarEdad() {
    const v = edad.value.trim();
    return /^\d+$/.test(v);
  }

  // Comprueba si la edad numérica está dentro del rango 0-120
  function edadEnRango() {
    const n = parseInt(edad.value.trim(), 10);
    return !Number.isNaN(n) && n >= 0 && n <= 120;
  }

  //Crea una fila <tr> en la tabla con los datos del registro
  function crearRegistro() {
    //Muestra en consola los datos del registro
    console.log(`Nombre: ${nombre.value.trim()} Edad: ${edad.value.trim()} Correo: ${correo.value.trim()}`);

    //Se crea un elemento de tipo fila
    const tr = document.createElement('tr');

    //Crea un elemento tipo celda para el nombre
    const tdNombre = document.createElement('td');
    tdNombre.textContent = nombre.value.trim();
    tr.appendChild(tdNombre);

    //Crea un elemento tipo celda para la edad
    const tdEdad = document.createElement('td');
    tdEdad.textContent = edad.value;
    tr.appendChild(tdEdad);

    //Crea un elemento tipo celda para el correo
    const tdCorreo = document.createElement('td');
    tdCorreo.textContent = correo.value.trim();
    tr.appendChild(tdCorreo);

    //Añade la fila a la tabla
    registroBody.appendChild(tr);
    //Muetra el contenedor de registros
    registroContainer.style.display = 'block';
  }

  //Limpia los campos del formulario
  function limpiarCampos() {
    //Simplemente se le coloca el valor de cadena vacia a cada campo y se devuelve el foco al primer campo
    nombre.value = '';
    edad.value = '';
    correo.value = '';
    nombre.focus();
  }

  //Elimina todos los registros visibles y oculta la sección
  function limpiarRegistros() {
    //Con innerHTML se elimina todo el contenido de la tabla
    registroBody.innerHTML = '';
    registroContainer.style.display = 'none';
  }

  //Botón borrar
  borrarBtn.addEventListener('click', () => {
    //Simplemente limpia los registros mostrados
    limpiarRegistros();
  });

  //Botón de registro
  registrarBtn.addEventListener('click', () => {
    //validarCampos es la función anterior que nos retornaba si un campo estaba vacio
    if (!validarCampos()) {
        //Se muestra una alerta y no se continua
        alert('Por favor completa todos los campos.');
        return;
    }
    //validarCorreo de igual forma nos retorbnaba si el correo era valido
    if (!validarCorreo()) {
        //Se muestra una alerta y se da el foco al campo del correo
        alert('Por favor ingresa un correo electrónico válido.');
        correo.focus();
        return;
    }
    //Envia una alerta si el campo edad no es valido
    if (!validarEdad()) {
      alert('Ingrese una edad válida (solo números, sin signos).');
      edad.focus();
      return;
    }
    //Validar rango 0-120
    if (!edadEnRango()) {
      alert('Ingrese una edad válida (0-120).');
      edad.focus();
      return;
    }
    //Si todo esta bien se crea el registro y se limpian los campos
    crearRegistro();
    limpiarCampos();
  });
});