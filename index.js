let URL = "http://www.omdbapi.com/?s=Disney&page=1&apikey=437c89ae";

async function getMovies() {
    try {
        let req = await fetch(URL);
        let res = await req.json();
        console.log(res);

        renderMovies(res.Search);
    } catch (err) {
        console.log(err);
    }
}

function renderMovies(movies) {
    const container = document.getElementById("movie-container");
    container.innerHTML = "";

    movies.forEach(movie => {
        let card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${movie.Poster}" alt="poster">
            <div class="card-title">${movie.Title}</div>
            <div class="card-year">${movie.Year}</div>
        `;

        container.appendChild(card);
    });
}

getMovies();

