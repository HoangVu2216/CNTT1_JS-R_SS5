class Book {
    private id: string;
    private title: string;
    private author: string;

    constructor(id: string, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    // chỉ đọc thông tin ra ngoài (id vẫn private)
    public getId(): string {
        return this.id;
    }
    public getInfo(): string {
        return `#${this.id} - ${this.title} (${this.author})`;
    }

    // cho phép cập nhật có kiểm soát
    public update(data: { title?: string; author?: string }): void {
        if (data.title !== undefined) this.title = data.title;
        if (data.author !== undefined) this.author = data.author;
    }
}

class Library {
    private books: Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    // sửa thông tin theo id; trả về true/false để biết có sửa được không
    public updateBookById(
        id: string,
        data: { title?: string; author?: string }
    ): boolean {
        const found = this.books.find(b => b.getId() === id);
        if (!found) return false;
        found.update(data);
        return true;
    }

    public showBooks(): void {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((b, i) => console.log(`${i + 1}. ${b.getInfo()}`));
    }
}

// --- Khởi tạo 5 sách ---
const b1 = new Book("B001", "Dế mèn phiêu lưu ký", "Tô Hoài");
const b2 = new Book("B002", "Lão Hạc", "Nam Cao");
const b3 = new Book("B003", "Truyện Kiều", "Nguyễn Du");
const b4 = new Book("B004", "Đất rừng phương Nam", "Đoàn Giỏi");
const b5 = new Book("B005", "Người lái đò sông Đà", "Nguyễn Tuân");

// --- Thư viện & thêm sách ---
const lib = new Library();
[b1, b2, b3, b4, b5].forEach(b => lib.addBook(b));

console.log("Trước khi sửa:");
lib.showBooks();

// --- Sửa thông tin sách có id B003 ---
const ok = lib.updateBookById("B003", {
    title: "Truyện Kiều (Ấn bản mới)",
    author: "Nguyễn Du"
});
console.log(ok ? "\nĐã sửa B003.\n" : "\nKhông tìm thấy B003.\n");

// --- Xem lại danh sách ---
console.log("Sau khi sửa:");
lib.showBooks();
