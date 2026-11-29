
const pages = document.querySelectorAll(".page");

let currentPage = 0;

function showPage(index) {
  pages[currentPage].classList.remove("active");

  currentPage = Math.max(
    0,
    Math.min(index, pages.length - 1)
  );

  pages[currentPage].classList.add("active");
}

document
  .getElementById("nextButton")
  ?.addEventListener("click", () => {
    showPage(currentPage + 1);
  });

document
  .getElementById("prevButton")
  ?.addEventListener("click", () => {
    showPage(currentPage - 1);
  });
