let modal = document.getElementById("modal");
let modalText = document.getElementById("modalText");
let closeModal = document.getElementById("closeModal");

function openModal(text) {
  modalText.innerHTML = text;
  modal.style.display = "block";
}

closeModal.onclick = function () {
  modal.style.display = "none";
};

window.onclick = function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
  }
};
