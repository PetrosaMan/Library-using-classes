## Approach to coding:

1. Develop the project as a console application.
- Classes and method
    - class Library
      - books [] // array of books
      - methods:
      - addBook() {} // brings up a form to enter details
      - displayBooks() {} // display all books
      - deleteBook() {}   // delete a book by id number
      - sortBooks() {}    // sort by title 
     
    - class Book  
     - properties 
     - id = crypto.randomUUID();
     - title
     - author
     - pages
     - read;
     - methods:
     - markAsRead()
     - toggleReadStatus()

2. Add html for book form

   <h1>Library using classes</h1>

    <button id="addBook" >Add Book</button>
    <hr> 

   <form id="bookForm">
        <label for="title">Title:</label>
        <input type="text" id="title" placeholder="Enter book title">
        <label for="author">Author:</label>
        <input type="text" id="author" placeholder="Enter book author">
        <label for="pages">Pages:</label>
        <input type="number" id="pages" placeholder="Enter number of pages">
        <label for="read">Read:</label>
        <input type="checkbox" id="read">
        <input type="submit" id="submitBook"></input>
        <button id="deleteBook">Delete Book</button>        
    </form>

3. Add javascript hide / show book form and,add
   a book to the library, and display book in console. 

 const bookForm = document.getElementById('bookForm');
  const addBookBtn = document.getElementById('addBook');
    addBookBtn.addEventListener('click', function() {        
        // A simple way to toggle visibility
        if(bookForm.style.display !== 'block') {
            bookForm.style.display = 'block';
        } else {
            bookForm.style.display = 'none';          
        }         
    });

const addNewBook = document.getElementById('submitBook');
    addNewBook.addEventListener('click', function(event){
    event.preventDefault();         
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const pages = document.getElementById('pages').value;
    const read = document.getElementById('read').checked;
    const book = new Book(title, author, pages, read);    
    library.addBook(book);
    document.getElementById("bookForm").reset();
    bookForm.style.display = 'none';
    library.displayBooks();   
});

const library = new Library();

4. Add and change code to display the library in the browser in the form of a card per book with with delete book button and read status check box