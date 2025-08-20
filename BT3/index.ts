class Employee {
    public name: string;       // public: có thể truy cập từ mọi nơi
    protected company: string; // protected: chỉ trong class và class con
    private phone: string;     // private: chỉ trong chính class

    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    // Phương thức in ra tất cả thuộc tính
    public printInfo(): void {
        console.log(`Name: ${this.name}`);
        console.log(`Company: ${this.company}`);
        console.log(`Phone: ${this.phone}`);
    }
}

// Tạo đối tượng từ lớp Employee
const emp1 = new Employee("Nguyen Van A", "ABC Corp", "0123456789");

// Gọi phương thức in thông tin
emp1.printInfo();
