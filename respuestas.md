## Pregunta 1

1. ¿qué ves? Borra mentalmente el _redirects: ¿qué verías y por qué?
En vez de aparecer un error 404 la página sigue mostrando hola, fitval. Sin el redirect me aparecería not found porque Netlify buscaría en dist un archivo llamado lo-que-sea, y no existe: solo hay index.html y los archivos de assets. Como no sabe que es una SPA, no carga index.html, así que React nunca llega a ejecutarse para decidir qué pintar.

## Pregunta 2

2. ¿qué pasaría si no devolvieras la limpieza y el usuario cambiara de página antes de los 5 segundos?


El temporizador seguiría activo aunque el componente hubiera desaparecido e intentaría actualizar su estado.
La limpieza con clearTimeout lo cancela y evita que siga ejecutándose innecesariamente.

## Pregunta 3

3. ¿qué pasa con el texto del buscador al recargar y al ir atrás? ¿Pasaría lo mismo si activity fuera un useState?

Al recargar la página, el texto del buscador se mantiene porque está guardado en la URL mediante useSearchParams.

Al pulsar Atrás, el navegador recupera la URL anterior y el buscador muestra el texto que tenía en ese momento.

## Pregunta 4

4. ¿cuántas peticiones salen la segunda vez? ¿Por qué? (Apunte 04, apartado 5, "La caché".)

La segunda vez deberían salir 0 peticiones nuevas, si RTK Query conserva en caché el resultado de la búsqueda spin porque RTK Query guarda los resultados de las consultas.

## Pregunta 5

5. ¿sigues dentro después de recargar? ¿Qué hay guardado en localStorage? ¿Por qué ese token no le serviría a una API de verdad?

Sí, sigo dentro después de recargar. El token se guarda en localStorage y se recupera al iniciar Redux. No serviría para una API real porque es un token simulado, no está firmado ni validado por el backend.

## Pregunta 6

6. ¿se ha borrado el Crossfit? Entonces, ProtectedRoute ¿basta para que un socio no pueda borrar clases? ¿Quién tiene que protegerlas de verdad?

Se ha borrado. Con ProtectedRoute no basta, solo protege las rutas de la interfaz. Quien tiene que proteger las clases es el backend, validando la autenticación y los permisos del usuario en cada petición.

## Pregunta 7

7. ¿quién hace que la tabla (y el horario de /classes) muestre la clase nueva? Explícalo con las palabras providesTags e invalidatesTags.

La actualización automática la gestiona RTK Query mediante las etiquetas:
- providesTags: la consulta getClasses proporciona la etiqueta "Class" cuando obtiene la lista de clases.
- invalidatesTags: la mutación createClass invalida esa misma etiqueta "Class" cuando crea una clase nueva.

Al invalidarse la etiqueta, RTK Query detecta que hay consultas activas que dependen de ella y vuelve a ejecutarlas automáticamente.
