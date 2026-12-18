const form = document.getElementById("studentForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const gender = document.querySelector('input[name="gender"]:checked');

    document.getElementById("showName").textContent =
        document.getElementById("name").value;
    document.getElementById("showEmail").textContent =
        document.getElementById("email").value;
    document.getElementById("showPhone").textContent =
        document.getElementById("phone").value;
    document.getElementById("showDepartment").textContent =
        document.getElementById("department").value;
    document.getElementById("showGender").textContent =
        gender ? gender.value : "Not selected";
    document.getElementById("showAge").textContent =
        document.getElementById("Age").value;
    document.getElementById("showDob").textContent =
        document.getElementById("dob").value;

    document.getElementById("result").hidden = false;
});