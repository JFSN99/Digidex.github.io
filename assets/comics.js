
document.querySelector("#Botao").addEventListener("click", Botao);

function Botao(e){

    let menu = document.querySelector("#menu");
    menu.classList.toggle("hidden");


}

function req(e){
    if(e.target.getAttribute("id") === "Digimon"){
        fetch("https://digimon-api.vercel.app/api/digimon")
        .then((resp) => resp.json())
        .then((json) => {
            showList(json);
            document.querySelector(".left-side").classList.toggle("hidden");
            document.querySelector(".info-cont").classList.replace("flex","hidden")

        })
    }
}

function showList(json){
    Objeto = json;
    let Dig = [];
    
    document.querySelector(".Lista").innerHTML = "";
    
    for(let i of Objeto){
        Dig.push(i.name)
    }
    
    for(let cont = prim_item; cont <= ult_item; cont++){
        let Newli = document.createElement("li");
        Newli.setAttribute("class","item bg-emerald-600 text-sm p-1 border-2 border-t-0 w-full font-Bebas text-center text-white hover:bg-white hover:text-emerald-600 md:text-xl lg:text-3xl")
        Newli.innerHTML = Dig[cont];
        document.querySelector(".Lista").appendChild(Newli)

    }

    ChamaFunc();
}

function ChamaFunc(){
    document.querySelectorAll(".item").forEach((item) => {
        item.addEventListener("click", showLog)
    })
}

function showLog(e){
    document.querySelector(".info-cont").classList.replace("hidden","flex")
    let digimon = document.querySelector(".digi-ph"); 
    let name = document.querySelector(".digimon-name");
    let lvl = document.querySelector(".digimon-level");
    
    
    
    for(let i of Objeto){
        if(i.name === e.target.innerHTML){
            name.innerHTML = `${i.name}</br>`;
            digimon.setAttribute("src",`${i.img}`);
            lvl.innerHTML = `${i.level}`;

        }
    }
}

function voltaL(){
    if(prim_item != 0){
        prim_item -= 10;
        ult_item -= 10;
        showList(Objeto);
        ChamaFunc();
    }
    
}
function andaL(){
    
    prim_item += 10;
    ult_item += 10;
    showList(Objeto);
    ChamaFunc();
}

let Objeto = null;
let prim_item = 0;
let ult_item = 9;
document.querySelector("#ant").addEventListener("click", voltaL);
document.querySelector("#prox").addEventListener("click", andaL);

document.querySelectorAll("#menu li").forEach((item) => {
    
   item.addEventListener("click", req);
})