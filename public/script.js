async function addReview() {

  const data = {
    company: document.getElementById("company").value.trim(),
    pros: document.getElementById("pros").value.trim(),
    cons: document.getElementById("cons").value.trim(),
    rating: document.getElementById("rating").value
  };

  console.log("Sending data:", data); // DEBUG

  const res = await fetch("http://localhost:3000/reviews", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  console.log("Server response:", result);

  alert("Review Added Successfully!");

  // Clear inputs
  document.getElementById("company").value = "";
  document.getElementById("pros").value = "";
  document.getElementById("cons").value = "";
  document.getElementById("rating").value = "";
}

async function search() {
  const name = searchCompany.value;

  const res = await fetch(`http://localhost:3000/reviews/${name}`);
  const data = await res.json();

  display(data);
}

function display(data) {
  let html = `<h3>${data.company}</h3>`;
  html += `<h4>Average Rating: ${data.averageRating} ⭐</h4>`;

  data.reviews.forEach((r,i)=>{
    html += `
      <hr>
      <h4>User ${i+1}</h4>
      <p><b>Pros:</b> ${r.pros}</p>
      <p><b>Cons:</b> ${r.cons}</p>
      <p><b>Rating:</b> ${r.rating} ⭐</p>
    `;
  });

  result.innerHTML = html;
}
