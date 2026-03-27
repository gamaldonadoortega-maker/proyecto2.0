document.getElementsByTagName("h1")[0].style.fontSize = "6vw";

function bodyLoad() {
    let btn = document.getElementById("btn");

    btn.style.fontSize = "15px";
    btn.style.backgroundColor = "darkred";
    btn.style.color = "white";
    btn.style.padding = "10px";
    btn.style.borderRadius = "20px";
    btn.style.borderStyle = "dotted";
}

function changeTheme() {
    document.body.style.background = "#275EF5";
    document.body.style.color = "#F54927";

    document.getElementById("nameheading").style.color = "darkorange";

    let link = document.getElementById("anchorTag");
    link.style.color = "darkblue";
}

function changeImageOver() {
    document.getElementById("cartoon_img").src =
    "https://raw.githubusercontent.com/ShravantiHable/C49-C51/main/myCartoon1.png";
}

function changeImageLeave() {
    document.getElementById("cartoon_img").src =
    "https://raw.githubusercontent.com/ShravantiHable/C49-C51/main/myCartoon.png";
}