# Sistema de Gestión de Pokemones

## Descripción

Este proyecto es una aplicación web desarrollada para gestionar información de pokemones mediante operaciones CRUD (Crear, Leer, Actualizar y Eliminar).

La aplicación permite registrar pokemones con datos como nombre, altura, peso, tipo y descripción, utilizando un frontend moderno en React y un backend API desarrollado con Django REST Framework.

---

# Tecnologías utilizadas

## Frontend
- React
- Vite
- Bootstrap 5
- React Data Table Component
- React Hot Toast

## Backend
- Python
- Django
- Django REST Framework

## Base de datos
- MySQL

## Control de versiones
- Git
- GitHub

---

# Funcionalidades

- Registrar nuevos pokemones.
- Editar información de pokemones.
- Eliminar pokemones.
- Listar pokemones en una tabla dinámica.

## No pedidas, pero ya estaban en el proyecto del que me base
- Buscar pokemones por nombre o tipo.
- Diseño responsivo adaptable a dispositivos móviles.
- Notificaciones visuales para acciones del sistema.
- Consumo de API REST entre frontend y backend.

---

# Instrucciones para ejecutar el proyecto

## 1. Clonar el repositorio

```bash
git clone https://github.com/USUARIO/NOMBRE-REPOSITORIO.git
```

---

## 2. Backend (Django)

### Entrar a la carpeta examen_practico

```bash
cd examen_practico
```

### Crear entorno virtual

```bash
python -m venv venv
```

### Activar entorno virtual

#### Windows

```bash
venv\Scripts\activate
```

#### Linux / Mac

```bash
source venv/bin/activate
```

### Instalar dependencias

```bash
pip install -r requirements.txt
```

### Crear .env y modificarlo siguiendo el .env example
```bash
SECRET_KEY=pon_tu_secret_key_aqui

DEBUG=True

DB_NAME=nombre_de_la_bd
DB_USER=usuario_de_la_bd
DB_PASSWORD=password_de_la_bd
DB_HOST=localhost
DB_PORT=3306
```


## Crear base de datos
```MySQL
create database pokemon_ximena;
```

### Ejecutar migraciones

```bash
python manage.py makemigrations
python manage.py migrate
```

### Iniciar servidor

```bash
python manage.py runserver
```

---

## 3. Frontend (React)

### Entrar a la carpeta frontend

```bash
cd frontend
```

### Instalar dependencias

```bash
npm install
```

### Ejecutar proyecto

```bash
npm run dev
```

---

# Evidencias o capturas de pantalla

## Pantalla principal

![Pantalla principal](screenshots/principal.png)

## Formulario de registro lleno

![Formulario](screenshots/lleno.png)

## Formulario de edicion

```md
Es igual que el de registro, solo que permite la edicion de la informacion ya colocada con anterioridad.
```
![Tabla](./screenshots/editar.png)

## Eliminar

![Tabla](./screenshots/eliminar.png)



---

# Uso de Inteligencia Artificial

Sí se utilizó Inteligencia Artificial como apoyo durante el desarrollo del proyecto.

## ¿Para qué se utilizó?

- Diseño responsivo.
- Explicación de errores.
- Modificacion de los campos del codigo base (entidad producto) a la nueva entidad (entidad pokemon) para mayor velocidad.
- Apoyo en la documentación del proyecto (Generacion del README).
- Optimización de componentes React.

La IA fue utilizada únicamente como herramienta de apoyo al aprendizaje y desarrollo.

---