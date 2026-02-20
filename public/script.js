const result = document.getElementById("result");


// ===============================
// ✅ ADD REVIEW
// ===============================
async function addReview() {

  const data = {
    company: document.getElementById("company").value.trim(),
    pros: document.getElementById("pros").value.trim(),
    cons: document.getElementById("cons").value.trim(),
    rating: document.getElementById("rating").value
  };

  await fetch("http://localhost:3000/reviews", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  alert("Review Added Successfully!");

  document.getElementById("company").value = "";
  document.getElementById("pros").value = "";
  document.getElementById("cons").value = "";
  document.getElementById("rating").value = "";
}



// ===============================
// ✅ SEARCH FUNCTION
// ===============================
async function search() {

  const name = document
    .getElementById("searchCompany")
    .value;

  const res = await fetch(
    `http://localhost:3000/reviews?search=${name}`
  );

  const data = await res.json();

  display(data);
}



// ===============================
// ✅ DISPLAY FUNCTION
// ===============================
function display(data) {

  // If empty array
  if (!data || data.length === 0) {
    result.innerHTML = "<p>No companies found.</p>";
    return;
  }

  let html = "";

  data.forEach(company => {

    html += `<h3>${company.company}</h3>`;
    html += `<h4>Average Rating: ${company.averageRating} ⭐</h4>`;

    company.reviews.forEach((r, i) => {
      html += `
        <hr>
        <h4>User ${i + 1}</h4>
        <p><b>Pros:</b> ${r.pros}</p>
        <p><b>Cons:</b> ${r.cons}</p>
        <p><b>Rating:</b> ${r.rating} ⭐</p>
      `;
    });

    html += "<hr><hr>";
  });

  result.innerHTML = html;
}


// ===============================
// ✅ LIVE SEARCH (Simple Version)
// ===============================
const searchInput = document.getElementById("searchCompany");

searchInput.addEventListener("keyup", function () {
  search();
});