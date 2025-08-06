//literal object
const details = {
    Orderid: ORD-123456789,
    customer:
        {
            id:"ugyy7gh7",
            name: " joe doe",
            email: "joe.doe@gmail.com"

        },
        address:{
            street:"45 independence city",
            city: "lilongwe",country:"Malawi",
            postalCode:265
        }
    ,
    items: [{
        productID: "P-001",
        name:"wireless Mouse", quantuty:2, price:7500
    },
    {
    productid: "P-002",
     name:"Mechanical keyboard", quantuty:1, price:25500
     }],
     payment:{
        method:"Mobile money",
        phone:"0999123456",
        transactionid:"TXN-900123",
        success:true
     },
     delivery:{
        method:"Courier", status:"in transict", 
        estimatedDelivery:"2025-08-10"
     },
    discountCodes: {NEWUSER10, FREESHIP},
    orderTotal:40500,
    createdAt: "2025-08-04T14:25:00Z",
    updatedAt: "2025-08-05T14:25:00Z",
    // tags: [" Alice wawukali", " malawi wathu ", " malwi is onme"]
    
}
const additem =new details.items={productID: "P-003",
        name:"console", quantuty:3, price:100000}
details.payment.transactionid="TXN-12344u49"
details.orderTotal=7894004

//class object and constructor
class Details {
     constructor(id,customer,address,items,payment,privacy,delivery,discountCodes,orderTotal,createdAt,updatedAt){
        this.id=id;
        this.customer=customer;
        this.address=address;
        this.items=items;
        this.payment=payment;
        this.privacy=privacy;
        this.delivery=delivery
        this.discountCodes=discountCodes
        this.orderTotal=orderTotal
        this.createdAt=createdAt
        this.updatedAt=updatedAt

    }
}

//demonstration of JSON
let json = JSON.stringify(details);
console.log(json);

let json2 = JSON.parse(json)
console.log(json2);
  