

let inputBox = document.getElementById("email")
let addBtn = document.getElementById("addBtn")
let todoList = document.getElementsByTagName("ul")[0]
let deleteAllBtn = document.querySelector(".btn")
let editItem = null;

function errorsAlert(icon, title, message) {
  Swal.fire({
    icon: icon,
    title: title,
    text: message,
  });
}
function editHandler (e){
  editItem = e.parentElement.parentElement.parentElement
  inputBox.value = editItem.textContent.trim()
}

function addHandler () {
   if(editItem){  
    editItem.firstChild.textContent = inputBox.value
    editItem = null
    return
  }
if (inputBox.value.trim() == ""){
    errorsAlert("error","Something Went Wrong","Please Enter a Task")
    return
}
todoList.innerHTML += ` <li>
          ${inputBox.value}
          <div class="icons">
            <span><i class="fa-solid fa-trash" onclick="deleteHandler()"></i></span>
            <span><i class="fa-solid fa-pen-to-square" onclick="editHandler(this)"></i></span>
          </div>
        </li>`
inputBox.value = ""
}
addBtn.addEventListener("click",addHandler)
function deleteHandler(){
    
    event.target.parentElement.parentElement.parentElement.remove()

}
function deleteAllHandler () {
// console.log("Geo");
if (todoList.children.length == 0){
    errorsAlert("error","Some thing Went Wrong","Nothing to Delete")
    return
}
let todoArr = todoList.children
let i = 0;
while(i<todoList.children.length){
    todoList.children[i].remove()
}

}
deleteAllBtn.addEventListener("click",deleteAllBtn)
