// Định nghĩa lớp Vehicle
class Vehicle {
    name: string;
    year: number;
    company: string;

    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
    }

    // Hàm hiển thị thông tin
    displayInfo(): void {
        console.log(`Tên xe: ${this.name}, Năm sản xuất: ${this.year}, Hãng: ${this.company}`);
    }
}

// Tạo 2 đối tượng từ lớp Vehicle
const vehicle1 = new Vehicle("Civic", 2020, "Honda");
const vehicle2 = new Vehicle("Camry", 2022, "Toyota");

// In thông tin 2 đối tượng
vehicle1.displayInfo();
vehicle2.displayInfo();
