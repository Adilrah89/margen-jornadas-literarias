# Margen. Jornadas de escritura

Práctica 2 de Herramientas HTML y CSS II. El sitio presenta una edición ficticia de unas jornadas literarias en Barcelona. Incluye el programa, seis ponentes, un artículo y un taller para escribir y descargar microrrelatos.

## Desarrollo

Con Node 24 o una versión posterior compatible con las dependencias, ejecuta:

```sh
npm ci
npm run dev
```

El servidor de desarrollo escucha en el puerto 8123. Para comprobar los estilos y compilar las cuatro páginas:

```sh
npm run lint
npm run build
```

Netlify utiliza el comando de compilación de arriba y publica la carpeta `dist`. La web es estática. El editor cuenta las palabras en el navegador y descarga el borrador como TXT. El texto permanece en la pestaña hasta que se cierre o se recargue.

La base es UOC Boilerplate 3.14.0. Los créditos de fotografías y dependencias se encuentran en [Recursos](recursos/CREDITOS.md).
