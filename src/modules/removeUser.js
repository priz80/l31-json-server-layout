// const form = document.querySelector("form");
import { resetForm } from "./ResetInputs";

export const removeUser = (userServices, removUser, editId) => {
  const tableBody = document.getElementById("table-body");

  tableBody.addEventListener("click", async (e) => {
    const editBtn = e.target.closest(".btn-edit");
    if (editBtn) {
      const id = editBtn.closest("tr").dataset.id;
      editId(id);
    }

    const removeBtn = e.target.closest(".btn-remove");
    if (!removeBtn) return;

    const id = removeBtn.closest("tr").dataset.id;
    try {
      await userServices.deleteUser(id);
      removUser(id);
      // Сброс формы
      // form.reset();
      // form.querySelector('button[type="submit"]').textContent = "Сохранить";
      resetForm();
    } catch (error) {
      console.error("Не удалось удалить пользователя:", error.message);
    }
  });
};
