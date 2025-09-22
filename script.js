function store(){
    car={
        Brand:brand.value,
        Price:price.value,
        Key:key.value
    }

    if(car.Key in localStorage){
        alert("this item is already exsist")
    }
    else{
        localStorage.setItem(car.Key,JSON.stringify(car))
        alert("item added successfully")

        brand.value=""
        price.value=""
        key.value=""
    }
}

function retrive(){
   const retrive=carkey.value
   const find=JSON.parse(localStorage.getItem(retrive))

   if(find){
    result.innerHTML=
    `
    <div id=card class="card" style="width:18rem>
    <h1>car Details</h1>
    <ul class="list-group list-group-flush">
    <li class="list-group-item">${find.Brand}</li>
    <li class="list-group-item">${find.Price}</li>
    <li class="list-group-item">${find.Key}</li>
    </ul>
    </div>`
   }
   
   else{
    result.innerHTML=`<h1>item is not found</h1>`
   }
}

function remove(){
    const car=inputkey.value
    const Remove=localStorage.removeItem(car)
     if(car in localStorage){
       alert("item not removed")
     }
     else{
        alert("detais deletted successfully")
     }
    
}

function cleardata() {
  localStorage.clear(); 
  
}
