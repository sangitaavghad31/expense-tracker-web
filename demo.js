document.addEventListener("DOMContentLoaded", initialize);

function initialize(){
    let ulEle = document.getElementsByTagName("ul")[0];
    ulEle.innerHTML = "";

    let userList = JSON.parse(localStorage.getItem("itemsList")) || [];

    userList.forEach(user => display(user));
    document.getElementById("expense").value = "";
    document.getElementById("description").value = "";
    document.getElementById("category").value = "";
}

function handleSubmit(event) {  
    event.preventDefault();

    let expense = event.target.expense.value;
    let description = event.target.description.value;
    let category = event.target.category.value;
    
    let editId = sessionStorage.getItem("editId");


    if (editId) {
        updateData(editId, expense, description, category);
    } else {
        let item = {
            id: Date.now(),
            expense,
            description, 
            category
        }
        addData(item);
    }
    
}

function display(item) {
    let ulEle = document.getElementsByTagName("ul")[0];

    let liEle = document.createElement("li");
    liEle.appendChild(document.createTextNode(`${item.expense} ${item.description} ${item.category}`));
    liEle.id = item.id;
    let btnDelete = document.createElement("button");
    btnDelete.textContent = "Delete";
    btnDelete.className = "delete-btn";

    btnDelete.addEventListener("click", () => deleteData(item.id, liEle));

    let btnEdit = document.createElement("button");
    btnEdit.textContent = "Edit";
    btnEdit.className = "edit-btn";

    btnEdit.addEventListener("click", () => editData(item, liEle));

    liEle.appendChild(btnDelete);
    liEle.appendChild(btnEdit);
    ulEle.appendChild(liEle);
    document.getElementById("expense").value = "";
    document.getElementById("description").value = "";
    document.getElementById("category").value = "";
}


function addData(item) {
    let itemsList = JSON.parse(localStorage.getItem("itemsList")) || [];

    itemsList.push(item);
    localStorage.setItem("itemsList", JSON.stringify(itemsList));

    display(item);
}

function deleteData(itemId, liEle) {
    let itemsList = JSON.parse(localStorage.getItem("itemsList")) || [];

    let updatedList = itemsList.filter(item => item.id != itemId);

    localStorage.setItem("itemsList", JSON.stringify(updatedList));

    liEle.remove();
    
    }

    function editData(item, liEle) {
        document.querySelector("input[name='expense']").value = item.expense;
        document.querySelector("input[name='description']").value = item.description;

        document.querySelector("select[name='category']").value = item.category;
        sessionStorage.setItem("editId", String(item.id));
        currentLi = liEle;
}

function updateData(editId, expense, description, category) {
    let itemsList = JSON.parse(localStorage.getItem("itemsList"))||[];
    for (let i = 0; i < itemsList.length; i++){
        if (itemsList[i].id ===Number(editId)) {
            itemsList[i].expense = expense,
                itemsList[i].description = description,
                itemsList[i].category = category;
        }
    }

    let liEle = document.getElementById(editId);
    liEle.innerHTML = `
    ${expense} ${description} ${category}
    <button className="edit-btn">Delete</button>
    <button className="delete-btn">Edit</button>
    `;
    localStorage.setItem("itemsList", JSON.stringify(itemsList));

    sessionStorage.removeItem("editId");
}
