function saveNote() {
  var note = document.getElementById("noteInput").value;
  document.getElementById("savedNote").innerText = "Saved Note: " + note;
}
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("recipeForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      document.getElementById("formMessage").innerText = "Recipe submitted successfully!";
      form.reset();
    });
  }
});