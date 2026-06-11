# Job Tracker

Aplicación web desarrollada con TypeScript y Vite para gestionar candidaturas de empleo.

Permite registrar ofertas de trabajo, actualizar su estado, eliminarlas y realizar búsquedas, manteniendo la información almacenada en el navegador mediante Local Storage.

## Funcionalidades

* Crear candidaturas de empleo.
* Visualizar todas las candidaturas registradas.
* Actualizar el estado de una candidatura.
* Eliminar candidaturas.
* Buscar candidaturas por nombre de empresa.
* Persistencia de datos mediante Local Storage.
* Renderizado dinámico del contenido.
* Validación básica de formularios.

## Tecnologías utilizadas

* TypeScript
* Vite
* HTML5
* CSS3
* Local Storage API

## Estructura del proyecto

```text
src/
│
├── models/
│   └── model.ts
│
├── helpers/
│   └── helpers.ts
│
├── ui/
│   └── render.ts
│
└── main.ts
```

### Responsabilidades

#### models

Define las estructuras de datos utilizadas por la aplicación.

```ts
interface JobApplication
type Status
```

#### helpers

Contiene la lógica de negocio y las utilidades:

* Validación de formularios
* Inicialización de Local Storage
* Eliminación de candidaturas
* Actualización de estados
* Búsqueda de candidaturas

#### ui

Responsable del renderizado dinámico de las candidaturas.

#### main

Punto de entrada de la aplicación.

Gestiona:

* Eventos del formulario
* Delegación de eventos
* Coordinación entre lógica, almacenamiento y renderizado

## Modelo de datos

```ts
interface JobApplication {
  id: number;
  empresa: string;
  puesto: string;
  estado: Status;
}
```

```ts
type Status =
  | "aplicado"
  | "entrevista"
  | "pendiente"
  | "rechazado";
```

## Conceptos practicados

* TypeScript básico e intermedio
* Interfaces y tipos personalizados
* Manipulación del DOM
* Delegación de eventos
* Métodos de arrays (`map`, `filter`)
* Persistencia con Local Storage
* Arquitectura modular
* Separación de responsabilidades
* CRUD básico


## Objetivo del proyecto

Este proyecto forma parte de mi roadmap de aprendizaje hacia el desarrollo Full Stack con TypeScript, Angular y Spring Boot.

El objetivo principal fue practicar la organización de código, la gestión de estado y la persistencia de datos sin utilizar frameworks, construyendo una base sólida antes de trabajar con Angular.
