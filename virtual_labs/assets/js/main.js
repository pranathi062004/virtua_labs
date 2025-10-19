document.addEventListener("DOMContentLoaded", () => {
  includeHTML("header", "includes/header.html");
  includeHTML("navbar", "includes/navbar.html");
  includeHTML("footer", "includes/footer.html");
});

function includeHTML(id, file) {
  fetch(file)
    .then(response => {
      if (!response.ok) throw new Error("File not found: " + file);
      return response.text();
    })
    .then(data => {
      document.getElementById(id).innerHTML = data;
    })
    .catch(error => console.error(error));
}
