/**
 * Enunciado 3: Búsqueda específica de información
 * 
 * Requerimientos:
 * - Consultar una publicación específica por ID.
 * - Validar si existen comentarios asociados.
 * - Mostrar detalles: Título, Contenido, Número de comentarios.
 * 
 * Endpoints:
 * - Publicaciones: http://localhost:3000/posts
 * - Comentarios: http://localhost:3000/comments
 */

const getPostdetalle = async (idBusqueda) => {
    // 1. Obtener publicaciones y comentarios
    const postsResponse = await fetch('http://localhost:3000/posts');
    const posts = await postsResponse.json();

    const commentsResponse = await fetch('http://localhost:3000/comments');
    const comments = await commentsResponse.json();

    // 2. Buscar la publicación específica
    let publicacionEncontrada = null;

    for (let i = 0; i < posts.length; i++) {
        // Usamos == para evitar problemas de tipos (string vs number)
        if (posts[i].id == idBusqueda) {
            publicacionEncontrada = posts[i];
            break; // Ya la encontramos, no hace falta seguir buscando
        }
    }

    // 3. Si no existe, mostramos error y terminamos
    if (publicacionEncontrada == null) {
        console.log('No se encontró ninguna publicación con el ID: ' + idBusqueda);
        return;
    }

    // 4. Contar los comentarios de esa publicación
    let contadorComentarios = 0;

    for (let j = 0; j < comments.length; j++) {
        // Verificar si el comentario pertenece al post encontrado
        if (comments[j].postId == publicacionEncontrada.id) {
            contadorComentarios = contadorComentarios + 1;
        }
    }

    // 5. Mostrar la información detallada
    console.log('--- Información de la Publicación ---');
    console.log('Título: ' + publicacionEncontrada.title);
    console.log('Contenido: ' + publicacionEncontrada.body);
    console.log('Número de comentarios asociados: ' + contadorComentarios);
}

// Ejecutar la función buscando el ID 1q    
getPostdetalle(11);
