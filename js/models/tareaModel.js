export class TareaModel {

    constructor() {
        this.tareas = [];
        this.cargar();
        // console.log("cargando tareas:", this.tareas);
    }

    agregarTarea(texto) {
        //insertamos la tarea dentro del objeto
        const nuevaTarea = {
            id: Date.now(),
            texto: texto,
            completado: false
        };
        this.tareas.push(nuevaTarea);
        this.guardar();
        // return nuevaTarea;
    }

    eliminarTarea(id) {
        //creamos un array nuevo sin el objeto con id que coincide
        this.tareas = this.tareas.filter(tar => tar.id !== id);
        this.guardar();

    }

    actualizarTarea(id) {
        //ubicamos el objeto dentro del array y lo guardamos
        const tarea = this.tareas.find(tar => tar.id === id);
        if (tarea) {
            tarea.completado = !tarea.completado;
            this.guardar();
        }

    }
    //edicion de tareas(cambiar texto)
    editarTarea(id,newText){
        const tarea = this.tareas.find(tar => tar.id === id);
        if(tarea) {
            tarea.texto=newText;

            this.guardar();
        }
    }

    //guardra en localStorage
    guardar() {
        localStorage.setItem('tareas', JSON.stringify(this.tareas));
    }

    cargar() {
        this.tareas = JSON.parse(localStorage.getItem('tareas')) || [];
    }

    //retorna total de tareas(array)
    obtenerTareas() {
        return this.tareas;
    }

    //retorna tarea por Id
    getTarea(id){
        this.tareas.find(tarea=>{
            return tarea.id===id;
        }) 
    }

}










/**
 *| find()
 ** Sirve para buscar un solo elemento dentro de un array y devolverlo(lo saca del array) devuelve el primer elemento que cumpla una condicion

 *| filter()
 ** sirve para crear un nuevo array con los elementos que cumplen una condición.
 */