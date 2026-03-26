function toggle(btn){
    let node = btn.parentElement.parentElement;

    let children = node.querySelector(".children");
    
    if(children == null){
        return;
    }
    if(children.style.display === "none"){
        children.style.display = "flex";  
        btn.innerText = "-";
    }else{
        children.style.display = "none"; 
        btn.innerText = "+";
    }

}
