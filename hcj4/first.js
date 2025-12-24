const btnEl=document.querySelector("#btn")
const birthdayEl=document.querySelector("#birthday")
const resultel=document.querySelector("#result")

function calculateage(){
 const birthdayValue=birthdayEl.value;
//  console.log(birthdayValue);
if(birthdayValue===""){
    alert("please enter your date or birth");
}else{
    const age= getAge(birthdayValue);
   
   resultel.innerText=`Your age is ${age} ${age>1? "years":"year"} old`
    console.log(age);
}

}





function getAge(birthdayValue){
    const currentDate=new Date();
    const birthdate= new Date(birthdayValue);
    let age=currentDate.getFullYear()-birthdate.getFullYear();
  //  console.log("age",age);

  const month=currentDate.getMonth()-birthdate.getMonth();
  if(month <0 ||(month===0&&
    currentDate.getDate()<birthdate.getDate()))
  {
    age--;
  }
  return age;
}


btnEl.addEventListener("click", calculateage)