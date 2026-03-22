let mainBtn = document.getElementById("loadUsers")
let usersDiv = document.getElementById("users")
let savedDiv = document.getElementById("savedUsers")
let searchInput = document.getElementById("searchInput")
 
//  Toast function
function showToast(message) {
  let toast = document.getElementById("toast");
  toast.innerText = message;
  toast.className = "show";
  setTimeout(function() {
    toast.className = toast.className.replace("show", "");
  }, 3000);
}


//Show saved Users
function showSavedUsers(){
let data = localStorage.getItem("savedUsers")
let arr = data ? JSON.parse(data) : []
savedDiv.innerHTML=""

if (!arr.length ) {
    savedDiv.innerHTML = `<p>No saved users yet</p>`;
    return;
  }

  //  Filter for  search
   let query = searchInput.value.toLowerCase();
   let filteredArr = arr.filter(user=>
    user.name.toLowerCase().includes(query)||
    user.email.toLowerCase().includes(query)
   );

filteredArr.forEach(function(user,index){
let div = document.createElement("div")
div.className="user"

div.innerHTML=`
<b>${user.name}</b><br>
    ${user.email}<br>
`
    //delete btn
    let delBtn = document.createElement("button")
    delBtn.innerText="delete";
    delBtn.className="deleteBtn"

    delBtn.addEventListener("click",function(){
      arr.splice(index,1)//remove user from arry
      localStorage.setItem("savedUsers",JSON.stringify(arr))
       showToast(user.name + " deleted ❌");
      showSavedUsers() //refresh ui
    })

/// Edit Btn
let editBtn = document.createElement("button")
editBtn.innerText = "Edit";
editBtn.className = "editBtn";

editBtn.addEventListener("click",function(){
  //Promt user for use value
   let newName = prompt("Enter New Name :",user.name);
   let newEmail = prompt("Enter New Email :",user.email);

   if(newName && newName){
    arr[index].name =newName;
    arr[index].email = newEmail;
    localStorage.setItem("savedUsers",JSON.stringify(arr))
          showToast(user.name + " updated ✏️");
    showSavedUsers()
   }
})

    div.appendChild(editBtn)
    div.appendChild(delBtn)
    savedDiv.appendChild(div)

  });
} 
searchInput.addEventListener("input",showSavedUsers)
showSavedUsers()

//Load users from API
mainBtn.addEventListener("click",function(){
fetch("https://jsonplaceholder.typicode.com/users")
.then (function(res){
   return res.json()
})
.then(function(data){
usersDiv.innerHTML="" 
data.forEach(function(user){
    let div = document.createElement("div")
    div.className="user"

    let saveBtn = document.createElement("button")
    saveBtn.innerText= "Save"
    saveBtn.className="saveBtn"

    div.innerHTML=`
    <b>${user.name}</b><br>
    ${user.email}<br>
    `;
   
    //Event
    saveBtn.addEventListener("click",function(){
 let saved = localStorage.getItem("savedUsers")
let arr = saved ? JSON.parse(saved) : []
arr.push(user)
localStorage.setItem("savedUsers",JSON.stringify(arr))
showToast(user.name + " saved successfully ✅");
//alert(user.name + "saved")
 showSavedUsers()
    })
     //
    div.appendChild(saveBtn)
    usersDiv.appendChild(div)
})
})
})