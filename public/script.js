async function addReview() {
  const data = {
    company: company.value,
    pros: pros.value,
    cons: cons.value,
    rating: rating.value
  };

  await fetch("http://localhost:3000/reviews", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  alert("Review Added!");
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
