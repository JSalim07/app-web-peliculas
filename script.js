const API_KEY = "63daf18bbb885910f559e44a58a82f4b";
const BASE_URL = "https://api.themoviedb.org/3/search/movie";

// Función principal con async/await
async function buscarPeliculas() {
    const query = document.getElementById("searchInput").value.trim();
    const resultadosDiv = document.getElementById("resultados");

    if (query === "") {
        resultadosDiv.innerHTML = "<h2>Escribe algo para buscar.</h2>";
        return;
    }

    try {
        const url = `${BASE_URL}?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
        
        const res = await fetch(url);
        const data = await res.json();

        resultadosDiv.innerHTML = "";

        if (data.results.length === 0) {
            resultadosDiv.innerHTML = "<h2>No se encontraron resultados.</h2>";
            return;
        }

        // Crear tarjetas
        data.results.forEach(pelicula => {
            const titulo = pelicula.title;
            const imagen = pelicula.poster_path
                ? `https://image.tmdb.org/t/p/w500${pelicula.poster_path}`
                : "https://via.placeholder.com/500x750?text=No+Image";

            const card = `
                <div class="card">
                    <img src="${imagen}" alt="${titulo}">
                    <h3>${titulo}</h3>
                </div>
            `;
            resultadosDiv.innerHTML += card;
        });

    } catch (error) {
        resultadosDiv.innerHTML = "<h2>Error al conectar con la API.</h2>";
        console.error(error);
    }
}
