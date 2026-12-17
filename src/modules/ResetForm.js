export const resetForm = () => {
  const form = document.querySelector("form");
  form.reset();
  form.querySelector('button[type="submit"]').textContent = "Сохранить";
};
