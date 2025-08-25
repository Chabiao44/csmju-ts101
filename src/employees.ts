// ประกาศ Interface Employee
interface Employee {
  id: number;
  name: string;
  position: string;
  salary: number;
}

// สร้างอาเรย์ employees อย่างน้อย 3 คน
const employees: Employee[] = [
  { id: 1, name: "Somchai", position: "Developer", salary: 30000 },
  { id: 2, name: "Suda", position: "Designer", salary: 28000 },
  { id: 3, name: "Anan", position: "Manager", salary: 40000 },
];

// ฟังก์ชันค้นหาพนักงานตามชื่อ
function findEmployeeByName(name: string): Employee | undefined {
  return employees.find(emp => emp.name.toLowerCase() === name.toLowerCase());
}

// แสดงผลข้อมูลพนักงานทั้งหมด
console.log("ข้อมูลพนักงานทั้งหมด:");
employees.forEach(emp => {
  console.log(`ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary}`);
});

// ทดสอบการค้นหาพนักงาน
const searchName = "Suda";
const result = findEmployeeByName(searchName);

console.log("\nผลการค้นหาพนักงาน:");
if (result) {
  console.log(`ID: ${result.id}, Name: ${result.name}, Position: ${result.position}, Salary: ${result.salary}`);
} else {
  console.log(`ไม่พบพนักงานชื่อ ${searchName}`);
}
