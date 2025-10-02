async function postData(endpoint,obj) {
    const peticion = await fetch(`http://localhost:3001/${endpoint}`,{
        method: "POST",
        headers: {
            "Content-Type": "application,json"
        },
        body: JSON.stringify(obj)
    })
    const respuesta = await peticion.json()
    return respuesta
    console.log(respuesta);
}

export {postData}

async function getData(endpoint) {
    const peticion = await fetch(`http://localhost:3001/${endpoint}`,{
        method: "GET",
        headers: {
            "Content-Type": "application,json"
        },
    })
    const respuesta = await peticion.json()
    return respuesta
}

export {getData}


async function deleteData(endpoint,id) {
    const peticion = await fetch(`http://localhost:3001/${endpoint}/${id}`,{
        method: "DELETE",
        headers: {
            "Content-Type": "application,json"
        },
    })
    const respuesta = peticion.json()
    console.log(respuesta);
}

export {deleteData}

async function patchData(endpoint,obj,id) {
    const peticion = await fetch(`http://localhost:3001/${endpoint}/${id}`,{
        method: "PATCH",
        headers: {
            "Content-Type": "application,json"
        },
        body: JSON.stringify(obj)
    })
    const respuesta = peticion.json()
    console.log(respuesta);
}

export {patchData}
