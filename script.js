const form = document.getElementById("movie-form");
const titleInput = document.getElementById("title");
const yearInput = document.getElementById("year");
const clearBtn = document.getElementById("clear-btn");

// ფორმის submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const movie = {
    title: titleInput.value,
    year: yearInput.value,
  };

  addMovie(movie);
  renderMovies();

  form.reset();
});

// Clear All ღილაკი
clearBtn.addEventListener("click", function () {
  clearMovies();
  renderMovies();
});

// პირველი ჩატვირთვა
document.addEventListener("DOMContentLoaded", function () {
  renderMovies();
});
