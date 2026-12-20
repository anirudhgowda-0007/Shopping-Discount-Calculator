let shoppingAmountValue=document.getElementById("shoppingAmount")
let originalAmountValue=document.getElementById("originalAmount")
let discountAmountValue=document.getElementById("discountAmount")
let finalAmountValue=document.getElementById("finalAmount")
let savedAmountValue=document.getElementById("savedAmount")

function  calculateButton(){
    let shoppingAmountValue=document.getElementById("shoppingAmount").value;
    if( shoppingAmountValue===""){
        savedAmountValue.textContent="Invalid Data"
        savedAmountValue.style.color="red" 
    }
    else{
       
       shoppingAmountValue=parseInt( shoppingAmountValue)
       originalAmountValue.textContent=shoppingAmountValue

       let discount = shoppingAmountValue * 10 / 100;
       let finalAmount = shoppingAmountValue - discount;

       discountAmountValue.textContent="₹"+discount
       finalAmountValue.textContent="₹"+finalAmount

       savedAmountValue.textContent="You saved ₹" +discount
       savedAmountValue.style.color="green" 

    }
}