function scanURL(){

    let url = document.getElementById("url").value;

    if(url.includes("login")){

        document.getElementById("result").innerHTML =
        "🔴 High Risk";

    }

    else{

        document.getElementById("result").innerHTML =
        "🟢 Safe";

    }

}