"Para el frontend ya tengo las interfaces de Cambio e Historial. ¿Qué más me falta para que el tipado de TypeScript no me dé errores al conectar con el backend?"
Respuesta: La IA me hizo ver que, como el backend devuelve los datos paginados, necesitaba una interfaz extra (HistorialResponse) para envolver la lista de historiales y los datos de las páginas (total, limit, etc.). También me sugirió cambiar el tipo de universidad en la interfaz a any, porque al usar populate en el servidor, lo que recibo es un objeto con el nombre de la uni y no solo el ID en string. Esto me ahorró errores de compilación al intentar mostrar el nombre de la universidad en la tabla de Angular



2. Pregunta / Prompt: "¿Cómo envío desde el servicio de Angular los datos de la página y el buscador al backend? He intentado pasar los parámetros pero no me funciona bien la URL."

Resultado / Uso: La IA me explicó que para pasar filtros en una petición GET de Angular hay que usar HttpParams. Me dio el ejemplo de cómo ir haciendo el .set() para cada parámetro (página, límite y búsqueda) y convertirlos a texto con .toString(). Gracias a esto, pude conectar la tabla de mi componente con el backend para que la paginación funcionara de verdad.

3. Pregunta / Prompt: "Tengo los archivos HTML de universidad-create, detail y dashboard. Pásame una versión modificada de estos archivos para que sirvan para el Historial. Necesito que el dashboard sea una tabla con buscador y paginación, y que el detalle muestre los valores anteriores y nuevos de cada cambio. Luego yo ya los retocaré a mano para que queden bien."

Resultado / Uso: La IA me dio una base de HTML y CSS aprovechando la estructura que ya funcionaba en las otras pantallas. Me sirvió para no tener que escribir todas las clases de Bootstrap de la tabla y el formulario de búsqueda desde cero. Después, yo entré en el código y modifiqué los nombres de las columnas y los campos para que mostraran los datos reales del historial (como valorAnterior y valorNuevo).

4. Pregunta / Prompt: "Me sale un error en la consola de Angular que dice Property 'nombre' does not exist on type 'string'. Esto me pasa en el HTML cuando intento poner historial.universidad.nombre. ¿Cómo lo arreglo si en la interfaz de TypeScript puse que era un string?"

Resultado / Uso: La IA me explicó que como estaba usando el populate en el backend, universidad ya no era solo un texto con el ID, sino que se convertía en un objeto. Por eso TypeScript se quejaba al intentar buscar el nombre dentro de un string. La solución fue cambiar el tipo a any en mi modelo del frontend. Con eso el error desapareció y ya pude ver el nombre de la universidad en la pantalla de detalles sin problemas.

MODELO USADO: GEMINI gemini 3 flash