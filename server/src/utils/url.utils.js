

 export function generateShortCode(){

    const str = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

    let code= ""

    for(let i=1;i<=6;i++){


        code=code  + str.charAt(Math.floor(Math.random()*str.length))



    }


return code



}

