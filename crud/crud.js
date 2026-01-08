let users = JSON.parse(localStorage.getItem("users")) || [];

showUsers();

function addUser() {
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;

  if (name === "" || age === "") {
    alert("Please fill this form");
    return;
  }

  users.push({ name, age });
  localStorage.setItem('users', JSON.stringify(users))

   document.getElementById("name").value=""
   document.getElementById("age").value=""
   
   showUsers()
}

function showUsers(){
    let tbody=document.getElementById('tablebody')
    tbody.innerHTML=""

    users.forEach((user,index) => {
        tbody.innerHTML+=`
        <tr>
         <td>${user.name}</td>
         <td>${user.age}</td>
         
         <td>
         <button onclick="editUser(${index})">Edit</button>
         <button onclick="deleteUser(${index})">Delete</button>
         </td>
         </tr>
        `
    });
}

function editUser(index){
    let newname=prompt("Enter new name",users[index].name)
    let newage=prompt("Enter new name",users[index].age)

    if(newname && newage){
        users[index]={name:newname,age:newage}
        localStorage.setItem('users', JSON.stringify(users))
        showUsers()
    }
}

 function deleteUser(index) {
    users.splice(index, 1);
    localStorage.setItem("users", JSON.stringify(users));
    showUsers();
  }