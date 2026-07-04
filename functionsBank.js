// import { create } from "../SMS-Portal-JS/library/functions";

// import { element } from "./functionsBank.js";
function element(record){
    return document.querySelector(record);
}


function checkAccNo(accNumber){
    let bankAcc = /^[0-9]{9,18}$/
    return bankAcc.test(accNumber);
         

}

function checkName(name){
    let user = /^[a-zA-Z]+$/;
    return user.test(name);
}

function empty(record){
    let ans = record.filter(val => val == "");

    return (ans.length > 0)? true:false;
}

function getValue(key){
    return localStorage.getItem(key);
}

function setValue(key, value){
    return localStorage.setItem(key, value);
}

function setMessage(record, value){
    element(record).innerHTML = value;
}

function get(record){
    return element(record).value;
}

function set(record, data){
    element(record).value = data;
}

function lower(data){
    return data.toLowerCase();
}

function stringify(dataset){
    return JSON.stringify(dataset);
}

function parse(dataset){
    return JSON.parse(dataset);
}

function fetchDataOption(record, target){
    if(record !== null){
        let arr = parse(record);

        for(let val of arr){
            let liTag = create('option');
            let accLastDigi = String(val.accNo).slice(-4);
            liTag.innerHTML = `${val.name} (${accLastDigi})`;
            // liTag.value = val;

            element(target).append(liTag);
        }
    }
}

function create(el){
    return document.createElement(el);
}

function fetchDataAccount(record, target){
    if(record !== null){
        let arr = parse(record);

        for(let val of arr){
            let liTag = create('option');
            // let accLastDigi = String(val.accNo).slice(-4);
            liTag.innerHTML = `${val.name} (${val.accNo})`;
            // liTag.value = val;

            element(target).append(liTag);
        }
    }
}



export{
    empty, setMessage,get, 
    lower, checkAccNo, stringify, 
    setValue, getValue, set,
    parse, checkName, fetchDataOption,
    create, fetchDataAccount};