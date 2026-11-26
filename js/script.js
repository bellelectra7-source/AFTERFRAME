/* =====================================================
   AFTERFRAME — MAIN JAVASCRIPT
   Purpose: Website functionality and interactions
===================================================== */


/* ================= 1. DEMO MOVIE DATABASE ================= */

/*
   These are demonstration entries for our first homepage.
   Later, we'll replace this collection with a live movie API.

   Each movie has:
   - An ID
   - A title
   - A release year
   - A genre
   - A rating
   - A description
   - An image
   - A content type
*/

const movies = [

    {
        id: 1,
        title: "The Dark Knight",
        year: 2008,
        genre: "action",
        rating: "9.0",
        type: "movie",
        description: "A masked hero faces his greatest challenge when a dangerous criminal threatens Gotham City.",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 2,
        title: "The Notebook",
        year: 2004,
        genre: "romance",
        rating: "7.8",
        type: "movie",
        description: "A timeless romantic story about love, memories and two people whose lives remain connected.",
        image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 3,
        title: "The Haunting",
        year: 2024,
        genre: "horror",
        rating: "7.5",
        type: "movie",
        description: "An unsettling mystery unfolds inside an isolated house with a disturbing past.",
        image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 4,
        title: "The Last Journey",
        year: 2023,
        genre: "drama",
        rating: "8.1",
        type: "movie",
        description: "An emotional journey about family, sacrifice and the moments that change our lives.",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 5,
        title: "Midnight Pursuit",
        year: 2025,
        genre: "thriller",
        rating: "8.3",
        type: "movie",
        description: "A mysterious disappearance leads to a dangerous investigation.",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 6,
        title: "The Great Escape",
        year: 2022,
        genre: "action",
        rating: "7.9",
        type: "movie",
        description: "A thrilling adventure involving impossible odds and an extraordinary escape.",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 7,
        title: "Love in Paris",
        year: 2024,
        genre: "romance",
        rating: "8.0",
        type: "movie",
        description: "Two strangers discover an unexpected connection in the city of love.",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 8,
        title: "Behind Closed Doors",
        year: 2023,
        genre: "thriller",
        rating: "8.4",
        type: "movie",
        description: "Nothing is quite what it seems in this suspenseful psychological mystery.",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 9,
        title: "The Forgotten",
        year: 2021,
        genre: "horror",
        rating: "7.6",
        type: "movie",
        description: "A forgotten secret returns to haunt a family many years later.",
        image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 10,
        title: "Beautiful Chaos",
        year: 2025,
        genre: "drama",
        rating: "8.2",
        type: "movie",
        description: "A powerful story about finding yourself when life becomes unpredictable.",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 11,
        title: "Beyond the Stars",
        year: 2024,
        genre: "action",
        rating: "8.5",
        type: "movie",
        description: "An extraordinary journey into a mysterious world beyond our own.",
        image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 12,
        title: "The Silent House",
        year: 2022,
        genre: "horror",
        rating: "7.7",
        type: "movie",
        description: "A chilling mystery develops after strange events begin inside a quiet home.",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 13,
        title: "The Crowned",
        year: 2024,
        genre: "drama",
        rating: "8.7",
        type: "series",
        description: "An ambitious family fights for influence, power and survival.",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 14,
        title: "Dark Horizons",
        year: 2025,
        genre: "thriller",
        rating: "8.6",
        type: "series",
        description: "A gripping mystery connects a group of strangers in unexpected ways.",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 15,
        title: "Forever Yours",
        year: 2023,
        genre: "romance",
        rating: "8.2",
        type: "series",
        description: "An emotional romantic drama about relationships, choices and second chances.",
        image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=700&q=85"
    }

];


/* ================= 2. BROWSER STORAGE ================= */

/*
   Local storage saves information in the visitor's browser.

   This means favourites and recently viewed titles
   remain saved after refreshing the website.

   They are not shared between different devices.
*/

function getSavedData(key) {

    try {
        const data = JSON.parse(localStorage.getItem(key));

        return Array.isArray(data) ? data : [];

    } catch (error) {

        console.error("Could not read saved data:", error);

        return [];
    }
}


function saveData(key, data) {

    try {

        localStorage.setItem(key, JSON.stringify(data));

    } catch (error) {

        console.error("Could not save data:", error);

    }
}


let watchlist = getSavedData("afterframeWatchlist");

let recentlyWatched = getSavedData("afterframeRecentlyWatched");


/* ================= 3. MOVIE CARD GENERATOR ================= */

/*
   This function creates the HTML for each movie card.

   Instead of manually writing every movie card,
   JavaScript generates them from our movie database.
*/

function createMovieCard(movie) {

    const isSaved = watchlist.includes(movie.id);

    return `

        <article class="movie-card" data-id="${movie.id}">

            <div class="movie-poster">

                <img
                    src="${movie.image}"
                    alt="${movie.title} artwork"
                    loading="lazy"
                >

                <button
                    class="watchlist-button ${isSaved ? "saved" : ""}"
                    data-save="${movie.id}"
                    aria-label="Toggle ${movie.title} in favourites"
                    aria-pressed="${isSaved}"
                >
                    ${isSaved ? "♥" : "♡"}
                </button>

                <div class="poster-overlay">

                    <span class="poster-play">▶</span>

                </div>

            </div>

            <div class="movie-info">

                <h3>${movie.title}</h3>

                <div class="movie-meta">

                    <span>${movie.year}</span>

                    <span class="movie-rating">
                        ★ ${movie.rating}
                    </span>

                </div>

            </div>

        </article>

    `;
}


/* ================= 4. DISPLAY MOVIES ================= */

/*
   This function places movie cards inside a section.

   It is reused for trending movies, series and search results.
*/

function displayMovies(containerId, movieList) {

    const container = document.getElementById(containerId);

    if (!container) return;

    if (movieList.length === 0) {

        container.innerHTML = `
            <p class="empty-library">
                No titles found.
            </p>
        `;

        return;
    }

    container.innerHTML = movieList
        .map(movie => createMovieCard(movie))
        .join("");

}


/* ================= 5. LOAD HOMEPAGE CONTENT ================= */

function loadHomepage() {

    const allMovies = movies.filter(movie => movie.type === "movie");

    const allSeries = movies.filter(movie => movie.type === "series");

    // Display the first eight movies in the discovery section.
    displayMovies("discoverGrid", allMovies.slice(0, 8));

    // Display the trending movie collection.
    displayMovies("trendingGrid", allMovies.slice(0, 10));

    // Display television series.
    displayMovies("seriesGrid", allSeries);

    // Load the visitor's saved library.
    updateLibrary();

    // Load recently viewed titles.
    updateRecentlyWatched();

}


/* ================= 6. GENRE FILTERS ================= */

/*
   Clicking a genre filters the movie collection.

   For example:
   Selecting horror only displays horror movies.
*/

const genreButtons = document.querySelectorAll(".genre-button");

genreButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active styling from every genre.
        genreButtons.forEach(item => {
            item.classList.remove("active");
        });

        // Highlight the selected genre.
        button.classList.add("active");

        const selectedGenre = button.dataset.filter;

        let filteredMovies = movies.filter(movie => movie.type === "movie");

        if (selectedGenre !== "all") {

            filteredMovies = filteredMovies.filter(movie => {
                return movie.genre === selectedGenre;
            });

        }

        displayMovies("discoverGrid", filteredMovies);

    });

});


/* ================= 7. WATCHLIST FUNCTIONALITY ================= */

/*
   Visitors can save and remove movies from their library.

   This version stores saved titles in the browser.
*/

function toggleWatchlist(movieId) {

    const id = Number(movieId);

    if (watchlist.includes(id)) {

        // Remove a movie if it is already saved.
        watchlist = watchlist.filter(item => item !== id);

    } else {

        // Add a new movie to the watchlist.
        watchlist.push(id);

    }

    // Save the updated list.
    saveData("afterframeWatchlist", watchlist);

    // Refresh the movie cards.
    loadHomepage();

    // Refresh the currently open movie details.
    if (currentMovie) {
        updateModalWatchlistButton();
    }

}


function updateLibrary() {

    const savedMovies = movies.filter(movie => {
        return watchlist.includes(movie.id);
    });

    displayMovies("libraryGrid", savedMovies);

    const emptyMessage = document.getElementById("emptyLibrary");

    if (emptyMessage) {

        emptyMessage.style.display =
            savedMovies.length === 0 ? "block" : "none";

    }

}


/* ================= 8. RECENTLY VIEWED ================= */

/*
   Opening a movie's details adds it to recently viewed.

   Later, we can also record actual playback progress.
*/

function addToRecentlyWatched(movieId) {

    const id = Number(movieId);

    recentlyWatched = recentlyWatched.filter(item => item !== id);

    recentlyWatched.unshift(id);

    // Keep only the last ten viewed titles.
    recentlyWatched = recentlyWatched.slice(0, 10);

    saveData("afterframeRecentlyWatched", recentlyWatched);

    updateRecentlyWatched();

}


function updateRecentlyWatched() {

    const recentMovies = recentlyWatched
        .map(id => movies.find(movie => movie.id === id))
        .filter(Boolean);

    displayMovies("recentlyWatchedGrid", recentMovies);

}


/* ================= 9. MOVIE DETAILS MODAL ================= */

const movieModal = document.getElementById("movieModal");

let currentMovie = null;


/*
   Opens the movie details window when a visitor
   clicks on a movie poster.
*/

function openMovieDetails(movieId) {

    const movie = movies.find(item => item.id === Number(movieId));

    if (!movie) return;

    currentMovie = movie;

    document.getElementById("modalTitle").textContent = movie.title;

    document.getElementById("modalMeta").textContent =
        `${movie.year} · ${movie.genre.toUpperCase()} · ★ ${movie.rating}`;

    document.getElementById("modalDescription").textContent =
        movie.description;

    document.getElementById("modalImage").style.backgroundImage =
        `url("${movie.image}")`;

    updateModalWatchlistButton();

    movieModal.classList.add("show");

    movieModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    addToRecentlyWatched(movie.id);

}


function closeMovieDetails() {

    movieModal.classList.remove("show");

    movieModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


function updateModalWatchlistButton() {

    if (!currentMovie) return;

    const button = document.getElementById("modalWatchlist");

    const isSaved = watchlist.includes(currentMovie.id);

    button.textContent = isSaved
        ? "♥ Remove from my library"
        : "+ Add to my library";

}


document.getElementById("modalClose").addEventListener(
    "click",
    closeMovieDetails
);


movieModal.addEventListener("click", event => {

    if (event.target === movieModal) {

        closeMovieDetails();

    }

});


document.getElementById("modalWatchlist").addEventListener("click", () => {

    if (currentMovie) {

        toggleWatchlist(currentMovie.id);

    }

});


/* ================= 10. MOVIE CARD INTERACTIONS ================= */

/*
   Event delegation lets us handle clicks on movie cards
   even when JavaScript creates those cards dynamically.
*/

document.addEventListener("click", event => {

    const saveButton = event.target.closest("[data-save]");

    if (saveButton) {

        event.stopPropagation();

        toggleWatchlist(saveButton.dataset.save);

        return;
    }


    const movieCard = event.target.closest(".movie-card");

    if (movieCard) {

        openMovieDetails(movieCard.dataset.id);

    }

});


/* ================= 11. SEARCH FUNCTIONALITY ================= */

const searchToggle = document.getElementById("searchToggle");

const searchPanel = document.getElementById("searchPanel");

const closeSearch = document.getElementById("closeSearch");

const movieSearch = document.getElementById("movieSearch");

const searchMessage = document.getElementById("searchMessage");


function openSearch() {

    searchPanel.classList.add("show");

    movieSearch.focus();

}


function hideSearch() {

    searchPanel.classList.remove("show");

    movieSearch.value = "";

    searchMessage.textContent =
        "Start typing to discover something extraordinary.";

    loadHomepage();

}


searchToggle.addEventListener("click", openSearch);

closeSearch.addEventListener("click", hideSearch);


movieSearch.addEventListener("input", () => {

    const searchTerm = movieSearch.value.trim().toLowerCase();

    if (!searchTerm) {

        searchMessage.textContent =
            "Start typing to discover something extraordinary.";

        loadHomepage();

        return;
    }

    // Search through movie and series titles and genres.
    const searchResults = movies.filter(movie => {

        return (
            movie.title.toLowerCase().includes(searchTerm) ||
            movie.genre.toLowerCase().includes(searchTerm) ||
            movie.description.toLowerCase().includes(searchTerm)
        );

    });

    // Display results in the discovery collection.
    displayMovies("discoverGrid", searchResults);

    searchMessage.textContent =
        `${searchResults.length} result(s) found.`;

    // Move the visitor to the results.
    document.getElementById("discover").scrollIntoView({
        behavior: "smooth"
    });

});


/* ================= 12. MOBILE NAVIGATION ================= */

const menuToggle = document.getElementById("menuToggle");

const navigation = document.getElementById("navigation");


menuToggle.addEventListener("click", () => {

    navigation.classList.toggle("open");

});


/*
   Close the mobile menu after selecting a page.
*/

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("open");

    });

});


/* ================= 13. ACTIVE NAVIGATION ================= */

/*
   Highlight the navigation link belonging to the
   section currently being viewed.
*/

const sections = document.querySelectorAll("main section[id]");

const navigationLinks = document.querySelectorAll(".nav-link");


window.addEventListener("scroll", () => {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 140;

        if (window.scrollY >= sectionTop) {

            currentSection = section.id;

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");

        const target = link.getAttribute("href").substring(1);

        // Multiple sections can share a navigation destination.
        if (
            target === currentSection ||
            (currentSection === "discover" && target === "discover") ||
            (currentSection === "series" && target === "series")
        ) {

            link.classList.add("active");

        }

    });

});


/* ================= 14. LANGUAGE PREFERENCE ================= */

/*
   The language selector currently remembers the visitor's
   preferred language.

   Actual translations will be implemented in a later phase.
*/

const languageSelect = document.getElementById("languageSelect");

const savedLanguage = localStorage.getItem("afterframeLanguage");

if (savedLanguage) {

    languageSelect.value = savedLanguage;

}


languageSelect.addEventListener("change", () => {

    localStorage.setItem(
        "afterframeLanguage",
        languageSelect.value
    );

    alert(
        "Your language preference has been saved. Full translations are coming in a future update!"
    );

});


/* ================= 15. KEYBOARD INTERACTIONS ================= */

/*
   Press Escape to close the movie details window
   or the search panel.
*/

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeMovieDetails();

        hideSearch();

    }

});


/* ================= 16. START THE WEBSITE ================= */

/*
   This runs when the browser loads our JavaScript.

   It displays the movie collections and restores
   previously saved visitor information.
*/

document.addEventListener("DOMContentLoaded", () => {

    loadHomepage();

});


// Load the homepage immediately because this script
// is placed at the bottom of our HTML document.

loadHomepage();

console.log("AFTERFRAME website successfully loaded.");