/**
 * Enunciado 4: Eliminación lógica y validación de datos
 * 
 * Requerimientos:
 * - Validar si la publicación tiene comentarios.
 * - Si tiene comentarios -> NO eliminar.
 * - Si NO tiene comentarios -> Eliminar.
 * 
 * Endpoints:
 * - Publicaciones: http://localhost:3000/posts
 * - Comentarios: http://localhost:3000/comments
 */

const deletePostIfSafe = async (idEliminar) => {
    // 1. Obtener todos los comentarios para verificar
    const commentsResponse = await fetch('http://localhost:3000/comments');
    const comments = await commentsResponse.json();

    // 2. Verificar si existe algún comentario asociado al ID
    let tieneComentarios = false;

    for (let i = 0; i < comments.length; i++) {
        // Usamos == para comparar (por si uno es string y el otro numero)
        if (comments[i].postId == idEliminar) {
            tieneComentarios = true;
            break; // Apenas encontremos uno, ya sabemos que no se puede borrar
        }
    }

    // 3. Tomar decisión
    if (tieneComentarios) {
        console.log('No se puede eliminar la publicación ' + idEliminar + ' porque tiene comentarios asociados.');
    } else {
        // 4. Proceder a eliminar
        console.log('La publicación no tiene comentarios. Eliminando...');

        const deleteResponse = await fetch(`http://localhost:3000/posts/${idEliminar}`, {
            method: 'DELETE'
        });

        console.log('Publicación eliminada correctamente.');
    }
}

// Ejecutar función:
deletePostIfSafe(5); 
