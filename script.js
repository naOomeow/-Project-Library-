/*
            MY LIBRARY 
            NAOOMEOW / HJP
            THE ODIN PROJECT

*/

const myLibrary = []; //Where the objects will be saved

//Book COnstructor
function ID() {
    return crypto.randomUUID();
}

function Book(name, author, year, pages) {
    this.name = name;
    this.author = author;
    this.year = year;
    this.pages = pages;
    this.ID = ID(); 
};

function addBookToLibrary(name, author, year, pages) {
    const book = new Book(name, author, year, pages);
    myLibrary.push(book);
}

addBookToLibrary('Book', 'Auth', 1012, 10);
addBookToLibrary('dook', 'Authe', 1112, 230);

console.log(myLibrary);
