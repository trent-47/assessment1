//using break statements
trafficLight="green"
switch (trafficLight) {
    case "red":
        console.log("stop");
        break;
    case "yellow":
        console.log("Get ready");
        break;
    default:
        console.log("Go");
        break;//use of break in switch statement
}

//using continue statements
for(i = 1; i<=5; i++){
     console.log(i)
    if(i==4){
        console.log("loop shall be continued further ")
        continue; //use of continue 
    }
}
