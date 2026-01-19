function showDepartments() {
    document.getElementById("home").classList.remove("active");
    document.getElementById("departments").classList.add("active");
}

function goHome() {
    document.getElementById("departments").classList.remove("active");
    document.getElementById("home").classList.add("active");
    document.getElementById("departmentList").innerHTML = "";
}

function exitPortal() {
    alert("Thank you for visiting MBSTU Department Portal");
    window.close();
}

function loadDepartment(faculty) {
    if (faculty === "") {
        document.getElementById("departmentList").innerHTML = "";
        return;
    }

    var xhr = new XMLHttpRequest();
    xhr.open("GET", "mbstu.json", true);

    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var data = JSON.parse(xhr.responseText);
            var departments = data[faculty];

            var output = "";
            for (var i = 0; i < departments.length; i++) {
                output += "<li>" + departments[i] + "</li>";
            }
            document.getElementById("departmentList").innerHTML = output;
        }
    };

    xhr.send();
}
