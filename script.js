

let inp   = document.getElementById("inp");
let btn   = document.querySelector("#add-btn");
let list  = document.getElementById("tasklist");

btn.addEventListener("click", () => {

  let text = inp.value
  console.log(text);
  
  if(text == ""){
    alert("Please Enter Task ")
  }else{
    addDoto()
  }
});

function addDoto(){

 let text = inp.value;
  inp.value = ""; 
  let li = document.createElement("li");
  li.textContent = text;
  list.appendChild(li);  

  let del = document.createElement("button");
  del.textContent = "Delete";
  del.className = "delete-btn";
  li.appendChild(del);

  del.addEventListener("click", () => li.remove());

}


  

