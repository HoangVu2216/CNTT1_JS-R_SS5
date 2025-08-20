class Book {
    private id: number;
    private title: string;
    private author: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    // getter
    public getId(): number {
        return this.id;
    }

    public getTitle(): string {
        return this.title;
    }

    public getAuthor(): string {
        return this.author;
    }

    // setter để sửa thông tin
    public setTitle(newTitle: string): void {
        this.title = newTitle;
    }

    public setAuthor(newAuthor: string): void {
        this.author = newAuthor;
    }
}

class Library {
    private books: Book[] = [];

    // thêm sách
    public addBook(book: Book): void {
        this.books.push(book);
    }

    // xem danh sách sách
    public viewBooks(): void {
        this.books.forEach(book => {
            console.log(`ID: ${book.getId()}, Title: ${book.getTitle()}, Author: ${book.getAuthor()}`);
        });
    }

    // sửa sách theo id
    public updateBookById(id: number, newTitle: string, newAuthor: string): void {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.setTitle(newTitle);
            book.setAuthor(newAuthor);
            console.log(`✅ Đã sửa thông tin sách có ID = ${id}`);
        } else {
            console.log(`❌ Không tìm thấy sách có ID = ${id}`);
        }
    }

    // 🔎 tìm kiếm sách theo tên
    public searchBooksByTitle(title: string): void {
        const foundBooks = this.books.filter(b => b.getTitle().toLowerCase().includes(title.toLowerCase()));
        if (foundBooks.length > 0) {
            console.log(`🔎 Kết quả tìm kiếm với từ khóa "${title}":`);
            foundBooks.forEach(book => {
                console.log(`ID: ${book.getId()}, Title: ${book.getTitle()}, Author: ${book.getAuthor()}`);
            });
        } else {
            console.log(`❌ Không tìm thấy sách nào với tên chứa từ khóa "${title}"`);
        }
    }
}

// =================== Test ===================

// khởi tạo 5 quyển sách
const book1 = new Book(1, "Lập trình C", "Nguyễn Văn A");
const book2 = new Book(2, "Lập trình Java", "Trần Văn B");
const book3 = new Book(3, "Cấu trúc dữ liệu", "Lê Văn C");
const book4 = new Book(4, "Thuật toán", "Phạm Văn D");
const book5 = new Book(5, "Lập trình C", "Nguyễn Văn E");

// tạo thư viện
const library = new Library();

// thêm sách
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);

// in danh sách ban đầu
console.log("📚 Danh sách sách trong thư viện:");
library.viewBooks();

// tìm kiếm sách theo tên
console.log("\n🔎 Tìm kiếm với từ khóa 'C':");
library.searchBooksByTitle("C");

console.log("\n🔎 Tìm kiếm với từ khóa 'Java':");
library.searchBooksByTitle("Java");

console.log("\n🔎 Tìm kiếm với từ khóa 'Python':");
library.searchBooksByTitle("Python");
