export function showNotification(message: string): void {
  const existingNotification = document.querySelector(".notification-popup");

  if (existingNotification) {
    existingNotification.remove();
  }

  const notification = document.createElement("div");
  notification.classList.add("notification-popup");
  notification.textContent = message;

  document.body.append(notification);

  window.setTimeout(() => {
    notification.classList.add("is-visible");
  }, 10);

  window.setTimeout(() => {
    notification.classList.remove("is-visible");

    window.setTimeout(() => {
      notification.remove();
    }, 200);
  }, 2200);
}
