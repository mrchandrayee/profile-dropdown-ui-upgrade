(() => {
  const note = document.querySelector(".interaction-note");

  document.querySelectorAll(".demo").forEach(demo => {
    const items = [...demo.querySelectorAll(".menu-item")];
    const avatarButton = demo.querySelector(".avatar-button");

    items.forEach(item => {
      item.addEventListener("click", () => {
        items.forEach(other => other.classList.remove("active"));
        item.classList.add("active");
        const label = item.dataset.item;
        note.textContent = label === "Sign Out"
          ? "Sign Out selected — connect this action to your authentication flow."
          : `${label} selected in ${demo.classList.contains("premium-demo") ? "Premium" : "Basic"} menu.`;
      });
    });

    avatarButton.addEventListener("click", () => {
      const expanded = avatarButton.getAttribute("aria-expanded") === "true";
      avatarButton.setAttribute("aria-expanded", String(!expanded));
      const menu = demo.querySelector(".menu");
      menu.hidden = expanded;
      note.textContent = expanded ? "Profile menu closed." : "Profile menu opened.";
    });
  });
})();