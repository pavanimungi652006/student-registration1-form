const API_URL =
"https://0mcj64epig.execute-api.ap-south-1.amazonaws.com/pro/students";

async function registerStudent() {

  const student = {
    studentId:
      document.getElementById("studentId").value,

    name:
      document.getElementById("name").value,

    course:
      document.getElementById("course").value,

    email:
      document.getElementById("email").value
  };

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  });

  const data = await response.json();

  document.getElementById("message")
    .innerText =
      data.message || data.error;
}

async function viewStudents() {

  const response =
    await fetch(API_URL);

  const students =
    await response.json();

  let rows = "";

  students.forEach(student => {

    rows += `
      <tr>
        <td>${student.studentId}</td>
        <td>${student.name}</td>
        <td>${student.course}</td>
        <td>${student.email}</td>
      </tr>
    `;
  });

  document.getElementById("studentTable")
    .innerHTML = rows;
}