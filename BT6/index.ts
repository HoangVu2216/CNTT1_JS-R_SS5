class Book {
    private title: string;
    private author: string;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    public getTitle(): string {
        return this.title;
    }

    public getAuthor(): string {
        return this.author;
    }
}

class Library {
    private books: Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    public showBooks(): void {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ${book.getTitle()} - ${book.getAuthor()}`);
        });
    }
}

// --- Khởi tạo sách ---
let book1 = new Book("Lập trình C cơ bản", "Nguyễn Văn A");
let book2 = new Book("Java nâng cao", "Trần Thị B");
let book3 = new Book("Python cho người mới bắt đầu", "Lê Văn C");
let book4 = new Book("Học TypeScript", "Phạm Thị D");
let book5 = new Book("Cấu trúc dữ liệu và giải thuật", "Hoàng Văn E");

// --- Khởi tạo thư viện ---
let myLibrary = new Library();

// --- Thêm sách vào thư viện ---
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.addBook(book4);
myLibrary.addBook(book5);

// --- Hiển thị sách ---
myLibrary.showBooks();
