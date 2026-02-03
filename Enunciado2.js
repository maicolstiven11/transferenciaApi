

const getPostsAndComments = async () => {
    // 1. Obtener publicaciones
    const postsResponse = await fetch('http://localhost:3000/posts');
    const posts = await postsResponse.json();

    // 2. Obtener comentarios
    const commentsResponse = await fetch('http://localhost:3000/comments');
    const comments = await commentsResponse.json();

    // 3. Variables para el reporte
    let resultados = [];

    // 4. Recorrer cada publicación
    for (let i = 0; i < posts.length; i++) {
        let publicacion = posts[i];
        let contadorComentarios = 0;

        // 5. Contar cuántos comentarios tiene esta publicación
        for (let j = 0; j < comments.length; j++) {
            let comentario = comments[j];

            // Relacionamos por postId
            if (comentario.postId == publicacion.id) {
                contadorComentarios = contadorComentarios + 1;
            }
        }

        // 6. Determinar el estado
        let estado = 'Sin comentarios';
        if (contadorComentarios > 0) {
            estado = 'Con comentarios';
        }

        // 7. Guardar en la lista de resultados
        resultados.push({
            titulo: publicacion.title,
            numeroComentarios: contadorComentarios,
            estado: estado
        });
    }

    // 8. Mostrar resultados
    console.log('--- Reporte de Publicaciones y Comentarios ---');
    console.log(resultados);
}

// Ejecutar la función
getPostsAndComments();
