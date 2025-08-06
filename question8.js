function calculateDiscount(price, customerType, isHoliday) {
    let discountAmount=0
    if (price<=5000) {
        discountAmount=0
        console.log("no discount");      
    }else if(customerType=="Regular"){
        discountAmount+=0.05
    }else if(customerType=="Member"){
        discountAmount+=0.1
    }else if(customerType=="VIP"){
        discountAmount+=0.2
        if(isHoliday==true){
            discountAmount=0.05+0.2 
        }
    }
    finalPrice = price - discountAmount;
    return finalPrice;
    // discountAmount = (discountPercent / 100) * price;
}