const calculate=()=>{

    const Weight = document.getElementById("weight").value
    const Height = document.getElementById("height").value

    if(Weight && Height){
         
       weig = output.innerHTML = Weight/Height ** 2
       
    }
    else if(Weight){
       alert("Enter Height!!!")
    }
    else if(Height){
        alert("Enter Weight!!!")
    }
    else{
        alert("Enter Weight and Height!!!")
    }

    if( output.innerHTML<18){
       output.style.backgroundColor="yellow"
       output.innerHTML=`${weig} : Under Weight`
    }
    else if(output.innerHTML<24.9){
        output.style.backgroundColor="green"
         output.innerHTML=`${weig} : Normal`
    }
    else if(output.innerHTML<29.9){
        output.style.backgroundColor="orange"
         output.innerHTML=`${weig} : Over Weight`
    }
    else if(output.innerHTML>30){
        output.style.backgroundColor="red"
         output.innerHTML=`${weig} : Obese`
    }


}