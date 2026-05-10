function agregarTarea() {

    // Obtener el input
    const input = document.getElementById("tareaInput");

    // Obtener el texto escrito
    const textoTarea = input.value;

    // Validar que no esté vacío
    if(textoTarea === ""){
        alert("Por favor escribe una tarea");
        return;
    }

    // Obtener la lista
    const lista = document.getElementById("listaTareas");

    // Crear elemento li
    const nuevaTarea = document.createElement("li");

    // Agregar texto de tarea
    nuevaTarea.innerHTML = `
        ${textoTarea}
        <button class="eliminar" onclick="eliminarTarea(this)">
            X
        </button>
    `;

    // Agregar tarea a la lista
    lista.appendChild(nuevaTarea);

    // Limpiar input
    input.value = "";
}

function eliminarTarea(boton){

    // Eliminar el elemento padre (li)
    boton.parentElement.remove();
}