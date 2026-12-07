const btn=document.getElementById("btn");
const task=document.getElementById("task");
const add=document.getElementById("add");

btn.addEventListener("click",()=>{
    btn.disabled;
    if(task.innerHTML != ""){
        console.log("hello world");
        console.log(task.value);
        let li=document.createElement('li');
        li.innerHTML=task.value;
        task.value="";
        add.appendChild(li);
    }else{
        console.log("enter SomeThing")
    }
    
})