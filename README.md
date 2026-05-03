# 📝 POO To-Do App (MVC)

Aplicación desarrollada como práctica de Programación Orientada a Objetos **(POO)** y patrón **MVC** en **JavaScript.** 
Permite crear, editar, eliminar y filtrar tareas con persistencia en `localStorage`.

---

## 🚀 Demo


🔗 [Ver proyecto](https://poo-todo-mvc.netlify.app/)
---

## 🧠 Características

- ➕ Agregar tareas
- 🗑 Eliminar tareas
- ✔ Marcar tareas como completadas
- ✏️ Editar tareas en línea (contenteditable)
- 🔍 Filtros (todas, completadas, incompletas)
- 🌙 Modo oscuro / claro
- 💾 Persistencia con localStorage
- 🎨 Animaciones básicas en UI

---
## 🏗 Arquitectura

### 📦 Patrón MVC

Este proyecto está estructurado bajo el patrón **MVC**.

### 🔄 Flujo básico

1. El usuario interactúa con la vista
2. El controlador gestiona el evento
3. El modelo actualiza los datos
4. La vista se vuelve a renderizar

### 📁 Estructura del proyecto
```
POO-TO-DO
├─ css
│  └─ style.css
├─ doc
│  └─ Documentación del sistema de tareas.pdf
├─ index.html
├─ js
│  ├─ app.js
│  ├─ controllers
│  │  └─ tareaControlador.js
│  ├─ models
│  │  └─ tareaModel.js
│  └─ views
│     └─ tareaVista.js
└─ README.md

```

### 📦 Model
Maneja los datos de las tareas y la persistencia en localStorage.

### 🎮 Controller
Gestiona la lógica de la aplicación y la comunicación entre modelo y vista.

### 🖼 View
Encargada de la manipulación del DOM y la interfaz de usuario.

---

## 💾 Persistencia

Las tareas y el tema se guardan en `localStorage`, por lo que no se pierden al recargar la página.

---


## ▶️ Uso

1. Escribe una tarea en el campo de entrada
2. Presiona Enter para agregarla
3. Usa los botones para:
   - ✔ Marcar como completada
   - ✏️ Editar la tarea (haz clic fuera del campo para guardar)
   - 🗑 Eliminarla
4. Filtra las tareas según su estado
5. Cambia entre modo claro y oscuro con el botón de tema
---


## 📚 Documentación del código

Se incluye un documento PDF con una explicación detallada de la implementación del proyecto, incluyendo:

- Descripción de cada clase (Modelo, Vista y Controlador)
- Métodos principales y su funcionamiento
- Relación entre componentes
- Flujo de ejecución de la aplicación

👉 [Ver documentación](./doc/doc_tareas.pdf)

---

## 🛠 Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- LocalStorage
- POO
- MVC Pattern

---

## 📁 Instalación

1. Clonar el repositorio:
- Abrir index.html
```bash
git clone https://github.com/tuusuario/POO-TO-DO.git

