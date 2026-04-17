let cars = [
  {
    name: "Mahindra Thar",
    brand: "Mahindra",
    year: 2023,
    price: 1500000,
    hp: 130,
    image: "https://images.unsplash.com/photo-1626072778346-0ab1b4b16c4f"
  },
  {
    name: "Toyota Fortuner",
    brand: "Toyota",
    year: 2023,
    price: 3500000,
    hp: 201,
    image: "https://images.unsplash.com/photo-1583267746897-2cf415887172"
  },
  {
    name: "Toyota Innova Crysta",
    brand: "Toyota",
    year: 2023,
    price: 2200000,
    hp: 150,
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb"
  },
  {
    name: "Mahindra XUV700",
    brand: "Mahindra",
    year: 2024,
    price: 2500000,
    hp: 200,
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2"
  },
  {
    name: "Tata Harrier",
    brand: "Tata",
    year: 2023,
    price: 2000000,
    hp: 170,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8"
  },
  {
    name: "Hyundai Verna",
    brand: "Hyundai",
    year: 2023,
    price: 1500000,
    hp: 115,
    image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982"
  },
  {
    name: "Kia Sonet",
    brand: "Kia",
    year: 2023,
    price: 1200000,
    hp: 120,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6"
  },
  {
    name: "BMW M4",
    brand: "BMW",
    year: 2023,
    price: 9000000,
    hp: 503,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e"
  }
];

let editIndex = null;

// ✅ JUST FORMAT INR (NO MULTIPLY)
function formatINR(price) {
  const num = parseFloat(price) || 0;
  return "₹ " + num.toLocaleString("en-IN");
}

// DISPLAY
function displayCars() {
  const grid = document.getElementById("carGrid");
  const search = document.getElementById("search").value.toLowerCase();
  const brandFilter = document.getElementById("brandFilter").value;

  grid.innerHTML = "";

  cars.forEach((car, index) => {
    if (
      car.name.toLowerCase().includes(search) &&
      (brandFilter === "" || car.brand === brandFilter)
    ) {
      grid.innerHTML += `
        <div class="car-card">
          <img src="${car.image}">
          
          <div onclick="showDetails(${index})">
            <h3>${car.name}</h3>
            <p>${car.brand} • ${car.year}</p>
            <p>${formatINR(car.price)} • ${car.hp}HP</p>
          </div>

          <div class="card-actions">
            <button onclick="editCar(${index})">Edit</button>
            <button onclick="deleteCar(${index})">Delete</button>
          </div>
        </div>
      `;
    }
  });
}

// OPEN MODAL
function openModal() {
  editIndex = null;

  document.getElementById("modalTitle").innerText = "Add New Car";
  document.getElementById("saveBtn").innerText = "Add Car";

  document.querySelectorAll("#modal input").forEach(i => i.value = "");

  document.getElementById("modal").style.display = "flex";
}

// SAVE (FINAL FIX)
function saveCar() {
  let priceValue = document.getElementById("price").value.trim();

  // remove ₹ and commas if typed
  priceValue = priceValue.replace(/[₹,]/g, "");

  const car = {
    name: document.getElementById("name").value,
    brand: document.getElementById("brand").value,
    year: document.getElementById("year").value,
    price: parseFloat(priceValue) || 0,
    hp: document.getElementById("hp").value,
    image: document.getElementById("image").value
  };

  if (editIndex === null) {
    cars.push(car);
  } else {
    cars[editIndex] = car;
  }

  displayCars();
  closeModal();
}

// EDIT
function editCar(index) {
  const car = cars[index];
  editIndex = index;

  document.getElementById("modalTitle").innerText = "Edit Car";
  document.getElementById("saveBtn").innerText = "Update Car";

  document.getElementById("name").value = car.name;
  document.getElementById("brand").value = car.brand;
  document.getElementById("year").value = car.year;
  document.getElementById("price").value = car.price;
  document.getElementById("hp").value = car.hp;
  document.getElementById("image").value = car.image;

  document.getElementById("modal").style.display = "flex";
}

// DELETE
function deleteCar(index) {
  if (confirm("Delete this car?")) {
    cars.splice(index, 1);
    displayCars();
  }
}

// DETAILS
function showDetails(index) {
  const car = cars[index];

  document.getElementById("detailContent").innerHTML = `
    <h2>${car.name}</h2>
    <img src="${car.image}" style="width:100%">
    <p><b>Brand:</b> ${car.brand}</p>
    <p><b>Year:</b> ${car.year}</p>
    <p><b>Price:</b> ${formatINR(car.price)}</p>
    <p><b>HP:</b> ${car.hp}</p>
    <button onclick="closeDetail()">Close</button>
  `;

  document.getElementById("detailModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function closeDetail() {
  document.getElementById("detailModal").style.display = "none";
}

// LOAD
displayCars();