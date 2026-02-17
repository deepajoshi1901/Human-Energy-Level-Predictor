function calculateEnergy(){
  let sleep = +document.getElementById("sleep").value;
  let screen = +document.getElementById("screen").value;
  let water = +document.getElementById("water").value;
  let mood = document.getElementById("mood").value;
  let activity = document.getElementById("activity").value;

  let energy = 0;

  energy += sleep * 5;
  energy -= screen * 3;
  energy += water * 2;

  if(mood==="good") energy+=10;
  if(mood==="stress") energy-=10;

  if(activity==="medium") energy+=10;
  if(activity==="high") energy+=20;

  energy = Math.max(0,Math.min(100,energy));

  document.getElementById("energyText").innerText = energy + "%";
  document.getElementById("fill").style.width = energy + "%";

  let msg="";
  let fill=document.getElementById("fill");

  if(energy<40){
    msg="Low energy detected. Improve sleep, hydration and reduce screen time.";
    fill.style.background="#e53935";
  }else if(energy<70){
    msg="Moderate energy level. Small improvements can boost productivity.";
    fill.style.background="#fb8c00";
  }else{
    msg="High energy! Keep following your healthy routine.";
    fill.style.background="#43a047";
  }

  document.getElementById("suggestion").innerText=msg;
}
