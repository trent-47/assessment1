//using an if...else statement
let language = "Chichewa";
if(language== "Tumbuka"){
    console.log("Muli wuli");

}
else if (language== "yao"){
    console.log("Muli uli");
}
else{
    console.log("Muli bwanji?")
}

//using a switch statement
switch (language) {
    case "Tumbuka":
        console.log("Muli wuli");
        break;
    case "yao":
        console.log("Muli uli");
        break;
    default:
        console.log("Muli bwanji?");
        break;
}