// const form = document.querySelector("form");
import { resetForm } from "./ResetForm";
let selectState = [];

export const selectTable = (userServices, selectt) => {
  const btnGroup = document.querySelector(".btn-group");

  btnGroup.addEventListener("click", async (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    btnGroup
      .querySelectorAll("button")
      .forEach((b) => b.classList.remove("active"));
    // Ставим active на нажатую
    btn.classList.add("active");

    // Сброс формы
    // form.reset();
    // form.querySelector('button[type="submit"]').textContent = "Сохранить";
    resetForm();

    selectState = await userServices.getUsers();

    if (btn.id === "btn-isChildren") {
      selectState = selectState.filter((user) => user.children === true);
    } else if (btn.id === "btn-isPermissions") {
      selectState = selectState.filter((user) => user.access === true);
    }
    // "btn-isAll" — без фильтрации, все данные

    selectt(selectState);
  });
};
