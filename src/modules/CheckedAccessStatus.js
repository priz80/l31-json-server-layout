export const checkedAccessStatus = (userServices, checkStatus) => {
  const tbody = document.getElementById("table-body");

  tbody.addEventListener("change", async (e) => {
    const switchInput = e.target.closest(".form-check-input");
    if (!switchInput) return;

    const tr = switchInput.closest("tr");
    const id = tr.dataset.id;
    const newAccess = switchInput.checked;

    try {
      await userServices.updateUser(id, { access: newAccess });
      checkStatus(id, newAccess);
    } catch (error) {
      // Если сервер не ответил, возвращаем тумблер в исходное положение
      switchInput.checked = !newAccess;
      console.error("Не удалось обновить статус:", error.message);
    }
  });
};
