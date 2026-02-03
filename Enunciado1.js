/**
 * Enunciado 1: Usuarios activos y sus publicaciones
 * 
 * Propósito:
 * - Consultar lista de usuarios y publicaciones.
 * - Calcular la cantidad de publicaciones por usuario.
 * - Mostrar usuarios incluso si no tienen publicaciones.
 * 
 * Endpoints:
 * - Usuarios: http://localhost:3000/users
 * - Publicaciones: http://localhost:3000/posts
 */

const usuarios = async () => {
    // 1. Obtener la lista de usuarios
    const usersResponse = await fetch('http://localhost:3000/users');
    const users = await usersResponse.json();

    // 2. Obtener la lista de publicaciones
    const postsResponse = await fetch('http://localhost:3000/posts');
    const posts = await postsResponse.json();

    // 3. Crear una lista vacía para guardar los resultados
    let resultados = [];

    // 4. Recorrer la lista de usuarios
    for (let i = 0; i < users.length; i++) {
        let usuario = users[i];
        let cantidadPublicaciones = 0;

        // 5. Por cada usuario, recorrer todas las publicaciones para contarlas
        for (let j = 0; j < posts.length; j++) {
            let publicacion = posts[j];

            // Condicional: Si la publicación es del usuario Y el usuario está activo
            if (publicacion.userId == usuario.id && usuario.activo) {
                cantidadPublicaciones = cantidadPublicaciones + 1;
            }
        }

        // 6. Agregar el resultado a la lista
        resultados.push({
            nombre: usuario.name,
            cantidadPublicaciones: cantidadPublicaciones
        });
    }

    // 7. Mostrar resultado final
    console.log('--- Listado de Usuarios y Cantidad de Publicaciones ---');
    console.log(resultados);
}

// Ejecutar la función
usuarios();