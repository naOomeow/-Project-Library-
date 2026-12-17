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

//Display Book on PAGE
const gridContainer = document.querySelector(`.grid-container`);
const addButton = document.querySelector(`#add-book`);
const formBox = document.querySelector(`#form`);
const submitBtn = document.querySelector(`#submit`);
const closeBtn = document.querySelector(`#close`);
//creates a grid item and applies it to the grid
function createGridItem() {
    const gridItem = document.createElement(`div`);
    gridItem.classList.add(`grid-item`);
    gridContainer.appendChild(gridItem);
}

//form
function dialogue_form() {
    formBox.showModal();
}

addButton.addEventListener(`click`, function (event) {
    event.preventDefault();
    dialogue_form();
});


closeBtn.addEventListener(`click`, function (event) {
    event.preventDefault();
    formBox.close()
});

//might use this
let libraryItems = myLibrary.length;
console.log(libraryItems);

submitBtn.addEventListener(`click`, function (event) {
    event.preventDefault();
    formBox.close();
});