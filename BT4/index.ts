class Vehicle {
    public name: string;      // public: truy cập được mọi nơi
    protected year: number;   // protected: chỉ dùng trong class và class con
    private company: string;  // private: chỉ dùng trong class
    readonly id: number;      // readonly: gán 1 lần, không thể thay đổi

    constructor(id: number, name: string, year: number, company: string) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

    // Hàm để in thông tin (vì company là private, không in trực tiếp bên ngoài được)
    public getInfo(): string {
        return `ID: ${this.id}, Name: ${this.name}, Year: ${this.year}, Company: ${this.company}`;
    }
}

// Tạo một thực thể
const myCar = new Vehicle(1, "Civic", 2020, "Honda");

// In thông tin
console.log(myCar.getInfo());

// Thử thay đổi thuộc tính
myCar.name = "CR-V";   // OK (public)
console.log(myCar.name);

// myCar.year = 2021;   // ❌ Lỗi: protected
// myCar.company = "Toyota"; // ❌ Lỗi: private
// myCar.id = 2; // ❌ Lỗi: readonly (không thể thay đổi)
