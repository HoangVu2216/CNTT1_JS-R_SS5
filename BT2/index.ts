class Student {
    id: number;
    age: number;
    email: string;

    constructor(id: number, age: number, email: string) {
        this.id = id;
        this.age = age;
        this.email = email;
    }

    // hàm in thông tin
    display(): void {
        console.log(`ID: ${this.id}, Age: ${this.age}, Email: ${this.email}`);
    }
}

// khai báo mảng chứa sinh viên
let students: Student[] = [];

// tạo sinh viên và thêm vào mảng
students.push(new Student(1, 20, "sv1@example.com"));
students.push(new Student(2, 21, "sv2@example.com"));
students.push(new Student(3, 22, "sv3@example.com"));

// duyệt mảng và in ra
for (let s of students) {
    s.display();
}
