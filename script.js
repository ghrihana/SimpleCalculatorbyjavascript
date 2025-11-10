function appendvalue(char){
    document.getElementById("display").value += char;
    
}

function ClearDisplay(){
    document.getElementById("display").value ="";
}

function DeleteLast(){
    document.getElementById("display").value = document.getElementById("display").value.slice(0,-1);
}

function getresult(){
    const result= document.getElementById("display");
    try{
        result.value = eval(result.value);
    }
    catch{
        result.value= "Error";
    }
    
}