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
    myLibrary.push(new Book(name, author, year, pages));
}

// addBookToLibrary('Book', 'Auth', 1012, 10);
// addBookToLibrary('dook', 'Authe', 1112, 230);

console.log(myLibrary);

//Display Book on PAGE
const gridContainer = document.querySelector(`.grid-container`);
const addButton = document.querySelector(`#add-book`);
const formBox = document.querySelector(`#form`);
const submitBtn = document.querySelector(`#submit`);
const closeBtn = document.querySelector(`#close`);
//creates a grid item and applies it to the grid
function elementcreate(elemnt) {
    return document.createElement(elemnt);
}
function createGridItem() {
    const gridItem = document.createElement(`div`);
    gridItem.classList.add(`grid-item`);
    gridContainer.appendChild(gridItem);
    const name = document.createElement(`p`);
    name.textContent = ``;
    gridItem.appendChild(name);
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

let bookAuthor = document.querySelector(`#author`);
let bookName = document.querySelector(`#name`);
let bookYear = document.querySelector(`#year`);
let bookPages = document.querySelector(`#pages`);

function getValues_AddBook() { //get values and make book
    let name = bookName.value;
    let author = bookAuthor.value;
    let year = bookYear.value;
    let pages = bookPages.value;
    addBookToLibrary(name, author, year, pages);
};


function DisplayUpdate() {
    let libraryItems = myLibrary.length
    console.log(libraryItems);
    for (let i = 0; i < libraryItems ; i++){
        createGridItem();
    };
};

submitBtn.addEventListener(`click`, function (event) {
    event.preventDefault();
    getValues_AddBook();
    formBox.close();
    DisplayUpdate();
    console.log(myLibrary);
});