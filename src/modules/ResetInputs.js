export const resetForm = () => {
  const form = document.querySelector("form");
  form.reset();
  form.querySelector('button[type="submit"]').textContent = "Сохранить";
};

export const resetInput = () => {
  const searchInput = document.getElementById("search-input");

  document.addEventListener("click", (event) => {
    if (!event.target.closest("button")) return;

    if (searchInput) {
      searchInput.value = "";
    }
  });
};
