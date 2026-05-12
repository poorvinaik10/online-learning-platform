function enrollCourse(courseName) {

  let courses = JSON.parse(localStorage.getItem("courses")) || [];

  let existing = courses.find(course => course.name === courseName);

  if (existing) {
    alert("Already Enrolled!");
    return;
  }

  courses.push({
    name: courseName,
    progress: 0
  });

  localStorage.setItem("courses", JSON.stringify(courses));

  alert("Enrolled Successfully!");
}

const myCourses = document.getElementById("myCourses");

if (myCourses) {

  let courses = JSON.parse(localStorage.getItem("courses")) || [];

  if (courses.length === 0) {
    myCourses.innerHTML = "<h3>No Courses Enrolled</h3>";
  }

  courses.forEach((course, index) => {

    myCourses.innerHTML += `

      <div class="course-item">

        <h3>${course.name}</h3>

        <p>Progress: ${course.progress}%</p>

        <div class="progress">
          <div class="progress-bar" style="width:${course.progress}%">
            ${course.progress}%
          </div>
        </div>

        <button onclick="updateProgress(${index})">
          Complete Lesson
        </button>

        ${course.progress === 100
          ? `<button onclick="downloadCertificate('${course.name}')">
                Download Certificate
             </button>`
          : ""
        }

      </div>

    `;
  });
}

function updateProgress(index) {

  let courses = JSON.parse(localStorage.getItem("courses")) || [];

  if (courses[index].progress < 100) {
    courses[index].progress += 20;
  }

  if (courses[index].progress > 100) {
    courses[index].progress = 100;
  }

  localStorage.setItem("courses", JSON.stringify(courses));

  location.reload();
}

function downloadCertificate(courseName) {

  const certificateContent = `

=====================================
        LEARNHUB CERTIFICATE
=====================================

This is to certify that

${courseName}

course has been successfully completed.

Congratulations!

=====================================

`;

  const blob = new Blob([certificateContent], {
    type: "text/plain"
  });

  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);

  link.download = courseName + "-Certificate.txt";

  link.click();
}

function searchCourses() {

  let input = document
    .getElementById("searchInput")
    .value
    .toLowerCase();

  let cards = document.querySelectorAll(".course-card");

  cards.forEach(card => {

    let title = card
      .querySelector("h3")
      .innerText
      .toLowerCase();

    if (title.includes(input)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }

  });
}
/* SIGNUP */

function signupUser(){

  let name = document.getElementById("signupName").value;

  let email = document.getElementById("signupEmail").value;

  let password = document.getElementById("signupPassword").value;

  if(name === "" || email === "" || password === ""){
    alert("Please fill all fields");
    return;
  }

  let user = {
    name,
    email,
    password
  };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Signup Successful!");

  window.location.href = "login.html";
}

/* LOGIN */

function loginUser(){

  let email = document.getElementById("loginEmail").value;

  let password = document.getElementById("loginPassword").value;

  let savedUser = JSON.parse(localStorage.getItem("user"));

  if(
    savedUser &&
    email === savedUser.email &&
    password === savedUser.password
  ){
    alert("Login Successful!");

    window.location.href = "index.html";

  }else{

    alert("Invalid Email or Password");

  }
}