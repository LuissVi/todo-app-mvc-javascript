export class TareaVista {
    form;
    inpTarea;
    contTareas;
    constructor() {
        this.contTareas = document.querySelector('#contTareas');
        this.inpTarea = document.querySelector('#inp-tarea');
        this.form = document.querySelector('#form');
        this.btnsFiltro = document.querySelectorAll('.filtro')
        this.btnTema = document.querySelector('#tema');
    }


    crearTarea(tarea) {

        const li = document.createElement('li');

        //obtenemos del objeto el id (modelo)
        li.dataset.id = tarea.id;

        if (tarea.completado) {
            li.classList.add('completado')
        }

        const spanTexto = document.createElement('span');

        //obtenemos la tarea del objeto(modelo)
        spanTexto.textContent = tarea.texto;
        spanTexto.classList.add('editar');

        const spanBtns = document.createElement('span');
        spanBtns.classList.add('spBotones');

        //crear botones con atributos
        //boton eliminar
        const btnDel = document.createElement('button');
        btnDel.dataset.accion = 'borrar';
        btnDel.innerHTML = `<i class="fa-solid fa-trash-can"></i>`;

        //boton check
        const btnCheck = document.createElement('button');
        btnCheck.dataset.accion = 'hecho';
        btnCheck.innerHTML = `<i class="fa-solid fa-check"></i>`;

        //boton editar
        const btnEdit = document.createElement('button');
        btnEdit.dataset.accion = 'editar';
        btnEdit.innerHTML = `<i class="fa-regular fa-pen-to-square"></i>`;

        //insertamos los botones al span
        spanBtns.append(btnDel,btnCheck,btnEdit);
        //insertamos a la lista
        li.append(spanTexto, spanBtns);

        //insertamos al DOM
        // this.contTareas.appendChild(li);

        //retorna li
        return li;
    }

    getTarea() {
        return this.inpTarea.value.trim();
    }

    limpiarInput() {
        this.inpTarea.value = '';
        this.inpTarea.focus();
    }

    errorInp() {
        this.inpTarea.placeholder = 'ESCRIBIR SU TAREA';
    }

    //funcion que muestra las tareas(pinta),el parametro es el array
    renderTareas(tareas) {
        //limpiamos todo la ul del DOM
        this.contTareas.innerHTML = '';

        tareas.forEach(tarea => {
            //recorremos el array y con cada objeto creamos la tarea
            const li = this.crearTarea(tarea);
            //insertamos al DOM
            this.contTareas.appendChild(li);
        });

    }

    tema() {
        // if (this.btnTema.innerHTML === '<i class="fa-solid fa-moon"></i>') {
        //     this.btnTema.innerHTML = '<i class="fa-solid fa-sun"></i>'
        // } else {
        //     this.btnTema.innerHTML = '<i class="fa-solid fa-moon"></i>';
        // }
        // document.body.classList.toggle('dark');

        //capturamos el icono actual
        document.body.classList.toggle('dark');
        const icono = this.btnTema.querySelector('i');

        if (document.body.classList.contains('dark')) {
            icono.classList.remove('fa-moon');
            icono.classList.add('fa-sun');
            //guardamos el valor en lS
            localStorage.setItem('tema', 'dark')

        } else {
            icono.classList.remove('fa-sun');
            icono.classList.add('fa-moon');

            //guardamos el valor el lS
            localStorage.setItem('tema', 'light');
        }
    }

   
}







