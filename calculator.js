function btnclick(val)
{
 document.getElementById("box1").value+=val

}



 function clearDisplay()
 {
    document.getElementById("box1").value="   "
 }


 function equalto(){
   
    var text=document.getElementById("box1").value
    try{
      var result=eval(text)
       document.getElementById("box1").value=result
   }
    
    catch{
        
       document.getElementById("box1").value="Error"
    }
 }