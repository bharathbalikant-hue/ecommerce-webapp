let at=0;
function login(){
    const mxat=2;
    
    if(at>=mxat){
        document.getElementById("username").disabled=true;
        document.getElementById("PASSWORD").disabled=true;
        document.getElementById("error").innerHTML='TO many attempts acess denied';
        return;

    }
    if (username.value.trim()==='123456789'&&PASSWORD.value.trim()==='5687'){
        window.location.href='home.html';
    }
     else if(username.value.trim() !=='123456789'&&PASSWORD.value.trim() !=='5687'){
        document.getElementById('error').innerHTML='wrong mobile number and password';
        at++;
    }
    
    else if (username.value.trim()!=='123456789'){
        document.getElementById("error").innerHTML='wrong mobile number';
        at++;
    }
    else if(PASSWORD.value.trim()!=='5687'){
        document.getElementById("error").innerHTML='wrong password';
        at++;
    }
    

}
