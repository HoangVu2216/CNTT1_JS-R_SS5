// 1. Khai báo hai biến firstName và lastName
let firstName: string = "john";
let lastName: string = "doe";

// 2. Hàm viết hoa chữ cái đầu tiên
function capitalize(word: string): string {
    if (word.length =class Rectangle {
        private width: number;
        private height: number;

        constructor(width: number, height: number) {
            this.width = width;
            this.height = height;
        }

        // Getter & Setter cho width
        public getWidth(): number {
            return this.width;
        }
        public setWidth(width: number): void {
            this.width = width;
        }

        // Getter & Setter cho height
        public getHeight(): number {
            return this.height;
        }
        public setHeight(height: number): void {
            this.height = height;
        }

        // Tính diện tích
        public getArea(): number {
            return this.width * this.height;
        }

        // Tính chu vi
        public getPerimeter(): number {
            return 2 * (this.width + this.height);
        }
    }

// --- Test ---
        let rect = new Rectangle(10, 5);
    console.log("Chiều rộng:", rect.getWidth());
    console.log("Chiều dài:", rect.getHeight());
    console.log("Chu vi:", rect.getPerimeter());
    console.log("Diện tích:", rect.getArea());

// Cập nhật lại kích thước
    rect.setWidth(20);
    rect.setHeight(15);
    console.log("\nSau khi cập nhật:");
    console.log("Chiều rộng:", rect.getWidth());
    console.log("Chiều dài:", rect.getHeight());
    console.log("Chu vi:", rect.getPerimeter());
    console.log("Diện tích:", rect.getArea());
== 0) return word; // Nếu chuỗi rỗng thì trả về chính nó
    return word.charAt(0).toUpperCase() + word.slice(1);
}

// 3. Kiểm tra và viết hoa chữ cái đầu của firstName và lastName
firstName = capitalize(firstName);
lastName = capitalize(lastName);

// 4. Ghép hai chuỗi lại thành fullName
let fullName: string = firstName + " " + lastName;

// 5. In kết quả ra màn hình
console.log(fullName); // 👉 "John Doe"
