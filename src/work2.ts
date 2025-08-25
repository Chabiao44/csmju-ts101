// Class สำหรับรายวิชา
class Course {
    constructor(name, grade) {
        this.name = name;   // ชื่อวิชา
        this.grade = grade; // เกรด (number)
    }
}

// Class สำหรับนักศึกษา
class Student {
    constructor(studentID, name) {
        this.studentID = studentID;
        this.name = name;
        this.courses = []; // เก็บรายวิชาแบบ Array
    }

    // เพิ่มรายวิชาใหม่
    addCourse(course) {
        this.courses.push(course);
    }

    // คำนวณเกรดเฉลี่ยรวม
    getAverage() {
        if(this.courses.length === 0) return 0;
        let total = 0;
        for(let course of this.courses) {
            total += course.grade;
        }
        return total / this.courses.length;
    }

    // แสดงข้อมูลนักศึกษา
    printInfo() {
        console.log(`Student ID: ${this.studentID}, Name: ${this.name}`);
        console.log("Courses:");
        for(let course of this.courses) {
            console.log(`  ${course.name}: ${course.grade}`);
        }
        console.log(`Average Grade: ${this.getAverage().toFixed(2)}`);
        console.log("----------------------------");
    }
}

// ------------------- การทำงานหลัก -------------------

// สร้างนักศึกษา 3 คน
let student1 = new Student("S001", "Alice");
let student2 = new Student("S002", "Bob");
let student3 = new Student("S003", "Charlie");

// เพิ่ม 4 รายวิชาให้แต่ละคน
student1.addCourse(new Course("Math", 3.5));
student1.addCourse(new Course("Physics", 4.0));
student1.addCourse(new Course("Chemistry", 3.0));
student1.addCourse(new Course("Biology", 3.8));

student2.addCourse(new Course("Math", 2.5));
student2.addCourse(new Course("Physics", 3.0));
student2.addCourse(new Course("Chemistry", 2.8));
student2.addCourse(new Course("Biology", 3.2));

student3.addCourse(new Course("Math", 4.0));
student3.addCourse(new Course("Physics", 4.0));
student3.addCourse(new Course("Chemistry", 3.5));
student3.addCourse(new Course("Biology", 3.7));

// แสดงข้อมูลนักศึกษาทุกคน
console.log("=== Before Adding New Course ===");
student1.printInfo();
student2.printInfo();
student3.printInfo();

// เพิ่มรายวิชาใหม่คนละ 1 วิชา
student1.addCourse(new Course("English", 4.0));
student2.addCourse(new Course("English", 3.5));
student3.addCourse(new Course("English", 3.8));

// แสดงผลหลังเพิ่มรายวิชา
console.log("=== After Adding New Course ===");
student1.printInfo();
student2.printInfo();
student3.printInfo();
