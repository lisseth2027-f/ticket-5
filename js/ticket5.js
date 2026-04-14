function accessLevel(){
    let isPaid = document.getElementById("isPaid_1").value === "true"
    let Plan = document.getElementById("Plan").value 

    if(!isPaid){
        document.getElementById("accessLevel").textContent = "Your access is blocked"
    }else if(Plan === "Premium"){
        document.getElementById("accessLevel").textContent = "You have full access"
    }else if(Plan === "Basic"){    
        document.getElementById("accessLevel").textContent = "You have limited access"
    }
}