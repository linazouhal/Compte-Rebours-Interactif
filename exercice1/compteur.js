const sec=document.body.querySelector("#nbrsec");
const bstart=document.body.querySelector("#btnstart");
const spancompter=document.body.querySelector("#compter");
bstart.addEventListener("click",function btstart(){
    let secondes=sec.value;
    spancompter.textContent=secondes;
    if(secondes<0){
        alert("donner un nombre valide");
    }
    else if(secondes==0){
        spancompter.innerHTML="fin compteur";
    }
    else{
    const stop=setInterval(()=>{
        if(secondes>1){
            secondes--;
       spancompter.innerHTML=secondes;}
       else{
        spancompter.innerHTML="fin compteur";
       clearInterval(stop);
       }
    },1000)}
});
