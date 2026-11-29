## Pregunta 1

1. ¿qué ves? Borra mentalmente el _redirects: ¿qué verías y por qué?
En vez de aparecer un error 404 la página sigue mostrando hola, fitval. Sin el redirect me aparecería not found porque Netlify buscaría en dist un archivo llamado lo-que-sea, y no existe: solo hay index.html y los archivos de assets. Como no sabe que es una SPA, no carga index.html, así que React nunca llega a ejecutarse para decidir qué pintar.

## Pregunta 2

2. ¿qué pasaría si no devolvieras la limpieza y el usuario cambiara de página antes de los 5 segundos?


El temporizador seguiría activo aunque el componente hubiera desaparecido e intentaría actualizar su estado.
La limpieza con clearTimeout lo cancela y evita que siga ejecutándose innecesariamente.