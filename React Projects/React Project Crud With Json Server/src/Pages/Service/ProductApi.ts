export async function ProductApiService() {
    let productUrl = await fetch("http://localhost:3000/product")
    let homePageShowData = await productUrl.json()
    return homePageShowData
}


export async function addDataApi(body:string) {
     let res = await fetch("http://localhost:3000/product", {
      method: "POST",
      body: JSON.stringify(body)  
    })
   
    return res.ok
}

export async function deleteProduct(id:string) {
     let res = await fetch(`http://localhost:3000/product/${id}`, {
      method: "DELETE",
    })
   
    return res.ok
}

export async function singleProductFetch(id:string) {
     let res = await fetch(`http://localhost:3000/product/${id}` )
    return await res.json()
}


export async function updateAi(id:any,body:any) {
     let res = await fetch(`http://localhost:3000/product/${id}`, {
      method: "PATCH",
      body: JSON.stringify(body)  
    })
   
    return res.ok
}