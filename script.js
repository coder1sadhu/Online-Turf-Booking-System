function selectTurf(name) {
  let user = localStorage.getItem("user");

  if (!user) {
    localStorage.setItem("selectedTurf", name);

    window.location = "login.html";

    return;
  }

  /* if logged in go booking page */
  localStorage.setItem("selectedTurf", name);

  window.location = "booking.html";
}

let form = document.getElementById("bookingForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    /* existing booking code */
  });
}

function registerUser() {
  let user = document.getElementById("username").value;

  let email = document.getElementById("email").value;

  let pass = document.getElementById("password").value;

  let role = document.getElementById("role").value;

  localStorage.setItem("user", user);

  localStorage.setItem("email", email);

  localStorage.setItem("password", pass);

  localStorage.setItem("role", role);

  document.getElementById("loginMsg").innerHTML = "Registered Successfully";
}

function loginUser(){

let user=
document.getElementById(
"username"
).value;

let pass=
document.getElementById(
"password"
).value;

let role=
document.getElementById(
"role"
).value;


if(
user==localStorage.getItem("user")
&&
pass==localStorage.getItem("password")
){

if(role=="Admin"){
window.location="admin.html";
}

else{
window.location="booking.html";
}

}

else{

document.getElementById(
"loginMsg"
).innerHTML=
"Invalid Login";

}

}
function logout() {
  window.location = "login.html";
}

/* DOUBLE BOOKING PREVENTION */

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

function checkBooking() {
  let turf = document.getElementById("turfName").value;

  let date = document.getElementById("bookDate").value;

  let slot = document.getElementById("timeSlot").value;

  let exists = bookings.find(
    (b) => b.turf === turf && b.date === date && b.slot === slot,
  );

  if (exists) {
    document.getElementById("slotMsg").innerHTML = "❌ Slot Already Booked";
  } else {
    document.getElementById("slotMsg").innerHTML = "✅ Slot Available";
  }
}

function confirmBooking() {
  let turf = document.getElementById("turfName").value;

  let date = document.getElementById("bookDate").value;

  let slot = document.getElementById("timeSlot").value;

  let exists = bookings.find(
    (b) => b.turf === turf && b.date === date && b.slot === slot,
  );

  if (exists) {
    alert("Slot already booked");

    return;
  }

  let booking = {
    turf,
    date,
    slot,
  };

  bookings.push(booking);

  localStorage.setItem("bookings", JSON.stringify(bookings));

  showBookings();

  document.getElementById("slotMsg").innerHTML = "Booking Successful";
}

function showBookings() {
  let area = document.getElementById("bookingList");

  if (!area) return;

  area.innerHTML = "";

  bookings.forEach((b) => {
    area.innerHTML += `
<div class='book-item'>
${b.turf}
<br>
${b.date}
<br>
${b.slot}
</div>
`;
  });
}

showBookings();

function makePayment() {
  document.getElementById("payMsg").innerHTML = "✅ Payment Successful";

  setTimeout(function () {
    window.location = "dashboard.html";
  }, 2000);
}

/* ADMIN */

function loadAdminBookings() {
  let box = document.getElementById("adminBookings");

  if (!box) return;

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  box.innerHTML = "";

  bookings.forEach((b) => {
    box.innerHTML += `
<div class='admin-booking'>

${b.turf}
<br>

${b.date}
<br>

${b.slot}

</div>
`;
  });

  document.getElementById("totalBookings").innerHTML = bookings.length;

  document.getElementById("totalRevenue").innerHTML =
    "₹" + bookings.length * 1000;
}

loadAdminBookings();

function clearBookings() {
  localStorage.removeItem("bookings");

  location.reload();
}

/* REVIEWS */

let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

function addReview() {
  let name = document.getElementById("reviewName").value;

  let text = document.getElementById("reviewText").value;

  let review = {
    name,
    text,
  };

  reviews.push(review);

  localStorage.setItem("reviews", JSON.stringify(reviews));

  showReviews();
}

function showReviews() {
  let box = document.getElementById("reviewList");

  if (!box) return;

  box.innerHTML = "";

  reviews.forEach((r) => {
    box.innerHTML += `
<div class='review-card'>

⭐ ${r.name}

<br><br>

${r.text}

</div>
`;
  });
}

showReviews();

if (document.getElementById("userBookings")) {
  let b = JSON.parse(localStorage.getItem("bookings")) || [];
  document.getElementById("userBookings").innerHTML = b.length;
  document.getElementById("matches").innerHTML = b.length;
  document.getElementById("payments").innerHTML = "₹" + b.length * 1000;
}

/* Auto select turf from homepage */

if (document.getElementById("turfName")) {
  let chosen = localStorage.getItem("selectedTurf");

  if (chosen) {
    document.getElementById("turfName").value = chosen;
  }
}

function goToLogin(turf){

localStorage.setItem(
"selectedTurf",
turf
);

window.location.href=
"login.html";

}