let hasDiscountCode = true

function processOrder() {
    if (hasDiscountCode) {
        console.log("Discount has been applied to food order")
    }

    else {
        console.log("Pay full price")
    }
}

processOrder()