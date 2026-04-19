



document.querySelector("#red").onclick = function(){
    document.querySelector("#demo").style.color = "red";
}
document.querySelector("#yellow").onclick = function(){
    document.querySelector("#demo").style.color = "yellow";
}
document.querySelector("#green").onclick = function(){
    document.querySelector("#demo").style.color = "green";
}




document.querySelectorAll(".test2").forEach( function(item) {
   
    item.onclick = function(event){
        document.querySelector("#test").style.color = event.target.id;
    }

})


document.querySelector("#form-valid").addEventListener("submit",function(event){

   var works = document.querySelector("#works").value;
   var result = document.querySelector("#result");

   var myLi = document.createElement("li");
   myLi.innerHTML = works;

   result.append("myLi");
   document.querySelector("#works").value ='';
   event.preventDefault();
})