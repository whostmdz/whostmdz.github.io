document.querySelectorAll("button[data-certification]").forEach((button) => {
  const dialog = document.getElementById(button.dataset.certification);

  button.addEventListener("click", () => {
    dialog.showModal();
  });

  dialog.addEventListener("close", () => {
    button.focus();
  });
});
