import { resetForm, resetInput } from "./ResetInputs";

export const editUserList = (userServices, { onUserAdded, onUserUpdated }) => {
  const form = document.querySelector("form");
  const formName = document.getElementById("form-name");
  const formEmail = document.getElementById("form-email");
  const formChildren = document.getElementById("form-children");
  const submitBtn = form.querySelector('button[type="submit"]');

  let editingId = null;

  const resetFormMode = () => {
    editingId = null;
    resetForm();
    resetInput();
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      name: formName.value.trim(),
      email: formEmail.value.trim(),
      children: formChildren.checked,
    };

    try {
      if (editingId) {
        const updatedUser = await userServices.updateUser(editingId, payload);
        onUserUpdated(updatedUser);
      } else {
        const createdUser = await userServices.addUser({
          ...payload,
          access: false,
        });
        onUserAdded(createdUser);
      }

      // Сбрасываем форму в обоих режимах (и после PATCH, и после POST)
      resetFormMode();
    } catch (error) {
      console.error("Не удалось сохранить пользователя:", error.message);
    }
  });

  const startEdit = (user) => {
    editingId = user.id;
    formName.value = user.name;
    formEmail.value = user.email;
    formChildren.checked = Boolean(user.children);
    submitBtn.textContent = "Обновить";
    formName.focus();
  };

  const handleUserRemoved = (removedId) => {
    if (editingId === removedId) {
      resetFormMode();
    }
  };

  return { startEdit, handleUserRemoved };
};
