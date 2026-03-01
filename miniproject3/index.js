let students = [
    { id: 1, name: "Nguyen Van An", age: 20, gpa: 8.5, status: "active" },
    { id: 2, name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active" },
    { id: 3, name: "Le Hoang Cuong", age: 22, gpa: 9.1, status: "inactive" },
    { id: 4, name: "Pham Thi Dung", age: 19, gpa: 6.8, status: "active" },
];
let nextID = 5;
const creatStudent = () => {
    let name = prompt("Enter student name :");
    if (name.trim() === "") return alert("Name cannot be empty!");

    let age = parseInt(prompt("Enter age: "));
    if (age <= 0) return alert("Invalid age!");

    let gpa;
    while (true) {
        gpa = parseFloat(prompt("Enter Gpa (0.0-10.0): "));
        if (gpa >= 0.0 || gpa >= 10.0) {
            alert("Eror");
            break;
            // return showMenu();
        }
    }

    let status;
    while (true) {
        status = prompt("Enter status (active/inactive): ").toLocaleLowerCase();
        if (status === "active" || status === "inactive") {
            alert("Eror");
            return showMenu();
        }
    }
    let newStudent = {
        id: nextID++,
        name: name,
        age: age,
        gpa: gpa,
        status: status,

    }
    students.push(newStudent)
    console.log("check add", students);
    alert(`students add succesfully\n ${newStudent.id} | Name : ${newStudent.name} | Age: ${newStudent.gpa} | Status: ${newStudent.status}`);
};

const printfStudents = () => {

};
const readAllStudents = () => {
    let infoStudents = students.map((student) => `ID: ${student.id}| Name: ${student.name}|Age: ${student.age}|Gpa: ${student.gpa}|Status: ${student.status}`).join("\n")

    let result = alert(infoStudents);
    return result;
}

const filterGpa = () => {
    let studentGoodGpa = students.filter((value) => value.gpa > 8);
    let result = studentGoodGpa.map(student => `ID: ${student.id}| Name: ${student.name}|Age: ${student.age}|Gpa: ${student.gpa}|Status: ${student.status}`).join("\n")
    return alert(result);
}
const updateStudents = () => {
    let id = +prompt("Enter ID: ");
    const student = students.find (value => value.id === id);

    if (!student){
        alert ("Error");
    }
    let newName = prompt("Enter name: ")
    let newGpa = parseFloat(prompt("Enter GPA: "));
    if ( newName && newName.trim() !== ""){
        students.name = newName ;
    }
    if (newGpa >= 0 && newGpa <= 10){
        student.gpa = newGpa ;
    }
    alert("Caap nhat sinh vien thanh cong!");
};
const dealetStudents =() => {
    let id = parseInt(prompt("Enter Id: "));
    let index = students.findIndex(value => value.id === id);

    if (students === -1 ){
        return alert("Khong tim thay sinh vien!");
    }
    students.splice(index,1);
    alert("Xoa sinh vien thanh cong!");

}
const complianceVerify = () => {
    let under18 = students.some (value => value.age <= 18);
    let fullActive = students.every (value => value.status === "actvie");

    alert (`Compiled Succes :
        Students under 18 : ${under18},
        Status active : ${fullActive},
    `);
}
const academicStats = () => {
    if (students.length === 0 ){
        return alert("No have gpa student!");
    }

    let total = students.reduce((acc,cur) => {
        return acc + cur.gpa 
    },0);
    let avg = (total / students.length).toFixed(2);
    alert(`Average GPA of all students: ${avg}`);
};
const dataNormalization = () => {

    let upperNames = students.map(s => s.name.toUpperCase());

    alert("Normalized Names:\n" + upperNames.join("\n"));
};

const showMenu = () => {
    let choice = +prompt(`
===== STUDENT MANAGEMENT SYSTEM =====
1. Create Student
2. Read All Students
3. Filter Scholarship Candidates (GPA > 8.0)
4. Update Student Profile
5. Delete Record
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
0. Exit
=====================================
Enter your choice:`)
    return choice;
};

const main = () => {
    let condition = true;
    while (condition) {

        switch (showMenu()) {
            case 1:
                creatStudent();
                break;
            case 2:
                readAllStudents();
                break;
            case 3:
                filterScholarship();
                break;
            case 4:
                updateStudents();
                break;
            case 5 : 
                dealetStudents();
                break ; 
            case 6 : 
                complianceVerify();
                break ;
            case 7 : 
                academicStats();
                break ; 
            case 8 : 
                dataNormalization();
                break ;
            case 0:
                alert("Goodbye! Thank you for using Student Management System.");
                condition = false;
                break;
            default:
                alert("Invalid choice!");
                break;
        }
    }
}
main();
