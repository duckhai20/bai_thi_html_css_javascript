document.getElementById('zooForm').addEventListener('submit', function(event) {
    event.preventDefault();

let errors = [];
const name = document.getElementById('name').value.trim();
const email = document.getElementById('email').value.trim();
const birthdate = document.getElementById('birthdate').value;
const age = document.getElementById('age').value.trim();
const motivation = document.getElementById('motivation').value.trim();

if (!name) errors.push("Name is required.");
if (!email) errors.push("Email is required.");
if (!birthdate) errors.push("Birth Date is required.");
if (!age || isNaN(age)) errors.push("Valid age is required.");
if (!motivation) errors.push("Motivation is required.");

const errorDiv = document.getElementById('errorMessages');
    if (errors.length > 0) {
        errorDiv.innerHTML = errors.map(err => `<div>${err}</div>`).join('');
    } else {
        errorDiv.innerHTML = "";
        alert("Application submitted successfully!");
        this.reset();
    }
});
