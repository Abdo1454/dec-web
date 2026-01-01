 function getDollar(){
    var dollar=document.getElementById('Dollar').value;
    var result=document.getElementById('result');

    if(isNaN(dollar)){
        result.innerHTML="Not At Number";
    }else if(dollar==0){
        result.innerHTML="Enter number";
    }else{

        result.innerHTML=dollar*50;
    }




    return false;
 }