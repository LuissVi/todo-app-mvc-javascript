import { TareaModel } from '../models/tareaModel.js';
import { TareaVista } from '../views/tareaVista.js';

export class TareaControlador {
    modelo = new TareaModel();
    vista = new TareaVista();

    constructor() {
        this.iniciar();
    }

    iniciar() {
        this.vista.renderTareas(this.modelo.obtenerTareas());
        //evento al formulario(evitar envio y recarga)
        this.vista.form.addEventListener('submit', e => {
            e.preventDefault();
            this.agregarTarea();
        })

        //evento al boton borrar
        this.vista.contTareas.addEventListener('click', e => {
            this.eliminarActualizar(e);
            // console.log(e);
        })

        //filtro de tareas
        this.vista.btnsFiltro.forEach(bt => {
            bt.addEventListener('click', () => {
                let est = bt.dataset.accion;
                console.log(est);
                this.filtrarTareas(est, bt);
            });
        });

        //cambio de tema claro/oscuro
        this.recuperarTema();

        this.vista.btnTema.addEventListener('click', () => {
            this.vista.tema();
        })
    }

    agregarTarea() {

        const texto = this.vista.getTarea();
        if (texto === '') {
            this.vista.errorInp();
            return;
        }
        /* para renderizado se cambiaron esta lineas */

        //guarda el objeto en el array y luego se guarda en'tarea'
        //const tarea=this.modelo.agregarTarea(texto);

        //creamos la tarea en la vista(pasamos de arg el objeto tarea)
        //this.vista.crearTarea(tarea);

        //AL MODIFICAR EL METODO EN LA VISTA
        //solo guarda en el array dekl modelo
        this.modelo.agregarTarea(texto);

        //obtenemos la ultima tarea del array
        const nueva = this.modelo.obtenerTareas().at(-1);
        const li = this.vista.crearTarea(nueva);

        li.classList.add('acordeon');

        this.vista.contTareas.appendChild(li);

        //forzar reflow (clave para animación)
        li.offsetHeight;

        //abrir acordeón
        li.classList.add('activo');

        //usamos el nuevo metodo(renderTareas() para insertar al DOM
        // this.vista.renderTareas(this.modelo.obtenerTareas());

        this.vista.limpiarInput();
    }

    //eliminar tarea con click(delegacion de eventos)
    eliminarActualizar(eventObj) {
        //al clickear en el icono borrar sube hasta el button
        const btnClickeado = eventObj.target.closest('button');
        //  console.log(btnClickeado);

        //si se clickea en otro lugar que no sea el boton
        if (!btnClickeado) return;

        //guardamos el valor encontrado 
        const li = btnClickeado.closest('li');
        // console.log(li);

        //obtenemos el dataset del li que es = al id
        const id = Number(li.dataset.id);

        //si clickeamos en el icono borrar
        if (btnClickeado.dataset.accion === 'borrar') {

            //quitamos del array(modelo)
            this.modelo.eliminarTarea(id);

            //eliminamos del DOM
            li.remove();
        }

        //boton check
        if (btnClickeado.dataset.accion === 'hecho') {

            //actualizamos array del modelo
            this.modelo.actualizarTarea(id)

            //aplicamos togle a la tarea
            li.classList.toggle('completado');
        }

        //agregamos funcionalidad editar
        if (btnClickeado.dataset.accion === 'editar') {
            const spanText = li.querySelector('.editar');

            //hacemos editable el contenido
            spanText.setAttribute('contenteditable', 'true');
            spanText.focus();

            //ubicamos el cursor al final del texto
            const rango = document.createRange();//objeto vacio de seleccion
            rango.selectNodeContents(spanText);//selecciona el texto interno
            rango.collapse(false); //ubica el cursor al final

            const seleccion = window.getSelection();
            seleccion.removeAllRanges();
            seleccion.addRange(rango);

            //evento guardar al salir del foco
            spanText.addEventListener('blur', () => {

                spanText.removeAttribute('contenteditable', 'true');

                const nuevoText = spanText.textContent.trim();

                if (nuevoText === '') {
                    this.vista.renderTareas(this.modelo.obtenerTareas());
                    return;
                }

                this.modelo.editarTarea(id, nuevoText);
                this.vista.renderTareas(this.modelo.obtenerTareas());
            }), { once: 'true' };




            /*esto se hizo antes como pureba */
            //pasamos el value del span
            // const nuevoTexto = prompt('editar Tarea', spanText.textContent);

            // if (nuevoTexto === null || nuevoTexto.trim() === '') return;

            // spanText.textContent = nuevoTexto

            // this.modelo.editarTarea(id,nuevoTexto);
            // this.vista.renderTareas(this.modelo.obtenerTareas());
        }
    }

    //metodo filtrar(se hizo al final luego del renderizado)
    filtrarTareas(estado, btnClick) {
        //recorremos el array del modelo
        const tareas = this.modelo.tareas;

        //pintamos el boton clickaedo
        this.vista.btnsFiltro.forEach(bt => {
            bt.classList.remove('active');//quita la clase active
        })

        //se da la clase al boton clickeado
        btnClick.classList.add('active');

        let tareasFiltradas;

        if (estado === 'true') {
            //filter se queda con los que son true(por teoria) o los que cumplen una condicion
            tareasFiltradas = tareas.filter(t => t.completado);
        }

        else if (estado === 'false') {
            tareasFiltradas = tareas.filter(t => !t.completado);
        }
        else {
            tareasFiltradas = tareas;
        }

        this.vista.renderTareas(tareasFiltradas);
    }



    //guardar en localStorage
    recuperarTema() {
        //recuperamso el tema guardado
        const temaGuardado = localStorage.getItem('tema');
        if (temaGuardado === 'dark') {
            document.body.classList.add('dark');
            const icono = this.vista.btnTema.querySelector('i');
            icono.classList.remove('fa-moon');
            icono.classList.add('fa-sun');
        }
    }
}