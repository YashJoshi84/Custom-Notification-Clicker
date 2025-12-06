const btnEnable = document.getElementById("enable");
const btnSend = document.getElementById("send");
const statusMsg = document.getElementById("status");

function updateStatus(text, type) {
  statusMsg.textContent = text;
  statusMsg.className = "";

  if (type === "error") {
    statusMsg.classList.add("error");
  } else if (type === "success") {
    statusMsg.classList.add("success");
  } else {
    statusMsg.classList.add("neutral");
  }
}
function check() {
  if (Notification.permission === "granted") {
    updateStatus("Notifications are enabled.", "success");
    btnEnable.textContent = "Enabled";
    btnEnable.disabled = true;
    btnSend.disabled = false;
  } else if (Notification.permission === "denied") {
    updateStatus("Notifications are blocked.", "error");
    btnEnable.disabled = true;
    btnSend.disabled = true;
  } else {
    updateStatus("...", "neutral");
  }
}

btnEnable.addEventListener("click", function () {
  Notification.requestPermission().then((permission) => {
    if (permission === "granted") {
      updateStatus("Permission granted.", "success");
      btnEnable.textContent = "Enabled";
      btnEnable.disabled = true;
      btnSend.disabled = false;
    } else {
      updateStatus("Permission denied.", "error");
    }
  });
});

btnSend.addEventListener("click", function () {
  if (Notification.permission === "granted") {
    const title =
      document.getElementById("titleInput").value || "👋 Hey there!";
    const message = document.getElementById("msgInput").value || "Whats up?";

    new Notification(title, {
      body: message,
    });

    updateStatus("Custom notification sent!", "success");
  } else {
    updateStatus("Not permitted.", "error");
  }
});

check();
