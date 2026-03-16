function onInput(el)  {
    console.log(el.value); 
}
var counter = 0;


function checkForm(el) {
    var name = el.name.value;
    var pass = el.pass.value;
    var repass = el.repass.value;
    var state = el.state.value;

    var fail = "";

    if (name == "" || pass == "" || repass == "" || state == "") {
        fail = "Заполните все поля";
    }
    else if (name.length < 1 || name.length > 50) {
        fail = "Имя должно быть от 1 до 50 символов";
    }
    else if (pass != repass) {
        fail = "Пароли не совпадают";
    }
    else if(pass.split(" ").length > 1) {
        fail = "Пароль не должен содержать пробелов";
    }

    if (fail != "") {
       document.getElementById("error").innerHTML = fail;
       return false;
    } else {
        alert("Форма успешно отправлена");
        return true;

    }   
     
    

}   