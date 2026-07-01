
/* ================= DATA ================= */

let students = JSON.parse(localStorage.getItem("students")) || [];
let staff = JSON.parse(localStorage.getItem("staff")) || [];
let courses = JSON.parse(localStorage.getItem("courses")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || [];
let results = JSON.parse(localStorage.getItem("results")) || [];

/* ================= LOGIN ================= */

function login(){

    let u = user.value;
    let p = pass.value;
    let r = role.value;

    if(u=="admin" && p=="1234"){

        alert("Login Success");

        document.getElementById("login").style.display="none";
        document.getElementById("dashboard").style.display="block";
        document.getElementById("student").style.display="block";
        document.getElementById("staff").style.display="block";
        document.getElementById("course").style.display="block";
        document.getElementById("attendance").style.display="block";
        document.getElementById("exam").style.display="block";

    } else {
        alert("Invalid Login");
    }
}

/* ================= STUDENT ================= */

function addStudent(){

    students.push({
        id:sid.value,
        name:sname.value,
        dept:sdept.value
    });

    localStorage.setItem("students",JSON.stringify(students));

    showStudents();
    updateDashboard();
}

function showStudents(){

    studentTable.innerHTML="";

    students.forEach((s,i)=>{

        studentTable.innerHTML+=`
        <tr>
            <td>${s.id}</td>
            <td>${s.name}</td>
            <td>${s.dept}</td>
            <td><button onclick="deleteStudent(${i})">Delete</button></td>
        </tr>`;
    });
}

function deleteStudent(i){
    students.splice(i,1);
    localStorage.setItem("students",JSON.stringify(students));
    showStudents();
}

/* ================= STAFF ================= */

function addStaff(){

    staff.push({
        id:fid.value,
        name:fname.value,
        salary:fsalary.value
    });

    localStorage.setItem("staff",JSON.stringify(staff));

    staffList.innerHTML = staff.map(s=>s.name+" - "+s.salary).join("<br>");
}

/* ================= COURSE ================= */

function addCourse(){

    courses.push({
        code:ccode.value,
        name:cname.value
    });

    localStorage.setItem("courses",JSON.stringify(courses));
}

/* ================= ATTENDANCE ================= */

function addAttendance(){

    attendance.push({
        id:attId.value,
        percent:attPer.value
    });

    localStorage.setItem("attendance",JSON.stringify(attendance));
}

/* ================= RESULT ================= */

function addResult(){

    let mark = mark.value;

    let grade = mark>=90?"A":
                mark>=75?"B":
                mark>=50?"C":"F";

    results.push({
        id:markId.value,
        mark:mark,
        grade:grade
    });

    localStorage.setItem("results",JSON.stringify(results));

    alert("Result Saved - Grade " + grade);
}

/* ================= DASHBOARD ================= */

function updateDashboard(){

    document.getElementById("tStudents").innerText = students.length;
    document.getElementById("tStaff").innerText = staff.length;
    document.getElementById("tCourses").innerText = courses.length;
}

/* ================= INIT ================= */

showStudents();
updateDashboard();