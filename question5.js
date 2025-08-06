//using an if...else statement
let trafficLight = "green";
if(trafficLight== "red"){
    console.log("Stop");

}
else if (trafficLight== "yellow"){
    console.log("Get Ready");
}
else{
    console.log("Go")
}

//using a switch statement
switch (trafficLight) {
    case "red":
        console.log("stop");
        break;
    case "yellow":
        console.log("Get ready");
        break;
    default:
        console.log("Go");
        break;
}

