let records = JSON.parse(localStorage.getItem("records")) || [];

function addRecord() {
  let brand = document.getElementById("brand").value;
  let sold = Number(document.getElementById("sold").value);
  let stock = Number(document.getElementById("stock").value);

  if (!brand || sold < 0 || stock < 0) {
    alert("Please enter valid details");
    return;
  }


  let available = stock - sold;

  if (available < 0) {
    alert("Out of Stock");
    return;
  }

  records.push({ brand, sold, stock, available });
  localStorage.setItem("records", JSON.stringify(records));

  displayData();
  updateSummary();
}

function displayData() {
  let body = document.getElementById("tableBody");
  body.innerHTML = "";

  records.forEach((r, index) => {
    body.innerHTML += `
      <tr>
        <td>${r.brand}</td>
        <td>${r.sold}</td>
        <td>${r.stock}</td>
        <td>${r.available}</td>
        <td>
          <button onclick="editRecord(${index})">Edit</button>
          <button onclick="deleteRecord(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deleteRecord(index) {
  records.splice(index, 1);
  localStorage.setItem("records", JSON.stringify(records));
  displayData();
  updateSummary();
}

function editRecord(index) {
  let r = records[index];
  document.getElementById("brand").value = r.brand;
  document.getElementById("sold").value = r.sold;
  document.getElementById("stock").value = r.stock;

  records.splice(index, 1);
  localStorage.setItem("records", JSON.stringify(records));
  displayData();
  updateSummary();
}

function updateSummary() {
  let totalSold = 0;
  let totalStock = 0;

  records.forEach(r => {
    totalSold += r.sold;
    totalStock += r.stock;
  });

  document.getElementById("totalSold").innerText = totalSold;
  document.getElementById("totalStock").innerText = totalStock;
}

// load data on refresh
displayData();
updateSummary();


// ================= GSAP ANIMATIONS =================

// Header animation
gsap.fromTo(
  ".header h1",
  { y: -50, opacity: 0 },
  { y: 0, opacity: 1, duration: 1 }
);


gsap.from(".header p", {
  y: 30,
  opacity: 0,
  duration: 1,
  delay: 0.5
});

// Form section animation
gsap.from(".form-section", {
  scale: 0.8,
  opacity: 0,
  duration: 1,
  delay: 1
});

// Table section animation
gsap.from(".table-section", {
  x: 100,
  opacity: 0,
  duration: 1,
  delay: 1.5
});

// Button hover animation
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    gsap.to(btn, { scale: 1.1, duration: 0.2 });
  });

  btn.addEventListener("mouseleave", () => {
    gsap.to(btn, { scale: 1, duration: 0.2 });
  });
});

