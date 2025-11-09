// HTML Elements
var bookmarkName = document.getElementById("bookmarkName");
var bookmarkURL = document.getElementById("bookmarkURL");
var subBtn = document.getElementById("subBtn");
var tableContent = document.getElementById("tableContent");
var boxInfo = document.getElementById("boxInfo");





//variabels
var bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];



//functions
// Creat function

function addBookMark() {
    if ((validateName() && validateUrl()) == true) {
        var BookMark = {
            name: bookmarkName.value,
            site: bookmarkURL.value
        }
        bookmarks.push(BookMark);
        localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
        displayBookMarks(bookmarks)
        clearInputs()
        console.log(bookmarks);
    }else{
        boxInfo.classList.remove("d-none");
    }
}

// display function

function displayBookMarks(array) {
    var siteDetails = "";
    for (let i = 0; i < array.length; i++) {
        siteDetails += `<tr>
                                <td>${i + 1}</td>
                                <td>${array[i].name}</td>
                                <td><button class="btn btn-visit" onclick="visitBookMark(${i})"><i class="fas fa-eye pe-2"></i>Visit</button></td>
                                <td><button class="btn btn-delete" onclick="deleteBookMark(${i})"><i class="fas fa-trash-can pe-2"></i>Delete</button></td>
                            </tr>`
    }
    tableContent.innerHTML = siteDetails
}

displayBookMarks(bookmarks)

// clear function

function clearInputs() {
    bookmarkName.value = '';
    bookmarkURL.value = '';
    bookmarkName.classList.remove("is-valid")
    bookmarkURL.classList.remove("is-valid")
}

// delete function

function deleteBookMark(index) {
    bookmarks.splice(index, 1);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    displayBookMarks(bookmarks);
}

// visit function 
function visitBookMark(index) {
    var bookmark = bookmarks[index];
        window.open(bookmark.site, "_blank")
}


function validateUrl() {
    var urlRegex = /^(https?:\/\/)(www\.)?[a-zA-Z0-9\-]+\.[a-z]{2,}(\S*)?$/;
    if (urlRegex.test(bookmarkURL.value) == true) {
        bookmarkURL.classList.add("is-valid")
        bookmarkURL.classList.remove("is-invalid")
        return true
    } else {
        bookmarkURL.classList.add("is-invalid")
        return false
    }
}
function validateName() {
    var bookmarkNameRegex = /^[a-zA-Z0-9]{3,}$/
    if (bookmarkNameRegex.test(bookmarkName.value) == true) {
        bookmarkName.classList.add("is-valid")
        bookmarkName.classList.remove("is-invalid")
        return true
    } else {
        bookmarkName.classList.add("is-invalid")
        bookmarkName.classList.remove("is-valid")
        return false
    }
}

function closeBtn() {
    boxInfo.classList.add("d-none")
}




