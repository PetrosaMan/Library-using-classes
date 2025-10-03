class Library {
  constructor() {
    this.books = [];
  }
  
  addBook(book) {
    this.books.push(book);
  }
  deleteBook(id) {
    console.log("remove book called");
    this.books = this.books.filter((book) => book.id !== id);
  }

  getBookById(id) {
    return this.books.find((book) => book.id === id);
  }

  render() {
    // Clear the container
    const container = document.getElementById("container");
    container.innerHTML = "";

    this.books.map((book) => {
      
      const id = book.id;
      const section = document.createElement("section");
      section.id = "book-card";
      section.setAttribute("data-id", id);
      const container = document.getElementById("container");
      container.appendChild(section);

      // render the library books to browser
      const h3 = document.createElement("h3");
      h3.classList.add("book-title");
      h3.textContent = "Title: " + book.title;

      let p1 = document.createElement("p");
      p1.classList.add("book-author");
      p1.textContent = "author: " + book.author;

      let p2 = document.createElement("p");
      p2.classList.add("book-id");
      p2.textContent = "book-id: " + book.id;

      let p3 = document.createElement("p");
      p3.classList.add("book-pages");
      p3.textContent = "pages: " + book.pages;
      
      let p4 = document.createElement("p");
      p4.classList.add("book-read");
      let readStatus =  book.read ? "yes" : "no";      
      p4.textContent = "read(y/n): " + readStatus;

      section.append(h3, p1, p2, p3, p4);
      console.log("card elements rendered ", h3, p1, p2, p3, p4);

      const div = document.createElement("div");
      div.classList.add("book-actions");
      div.id = "book-actions";

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete book";
      deleteBtn.classList.add("delete-btn");

      const toggleStatusBtn = document.createElement("button");
      toggleStatusBtn.textContent = "Read Status";
      toggleStatusBtn.classList.add("read-status-btn");

      toggleStatusBtn.addEventListener("click", () => {
        const book = library.getBookById(id);
        if (book) {
          book.toggleReadStatus();
          library.render();
        } else {
          console.error(`Book with ID ${id} not found.`);
        }
      });
      deleteBtn.addEventListener("click", () => {
        library.deleteBook(id);
        library.render();
      });
      div.append(deleteBtn, toggleStatusBtn);
      section.appendChild(div);
    });
  } // end of render() code
} // end of Library class

class Book {
  constructor(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID().toUpperCase();
  }
  markAsRead() {
    this.read = true;
  }

  toggleReadStatus() {
    this.read = !this.read;
  }
} // end of Book class

/******************************/

const dialog = document.querySelector("dialog");
const bookForm = document.getElementById("bookForm");
const addBookBtn = document.getElementById("addBook");

addBookBtn.addEventListener("click", function () {
  dialog.showModal();
});

const addNewBook = document.getElementById("submitBook");

addNewBook.addEventListener("click", function (event) {
  event.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read").checked;

  const book = new Book(title, author, pages, read);
  library.addBook(book);

  bookForm.reset();
  dialog.close();
  library.render();
});

const library = new Library();
