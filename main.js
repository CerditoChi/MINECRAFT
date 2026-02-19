var canvas = new fabric.Canvas("myCanvas");

var playerX = 10;
var playerY = 10;
var blockW = 30;
var blockH = 30;
var Pimg = "";
var Bimg = "";

function PU() {
    fabric.Image.fromURL("Alex.webp", function (img) {
        Pimg = img;
        Pimg.scaleToWidth(150);
        Pimg.scaleToHeight(140);
        Pimg.set({
            top: playerY,
            left: playerX
        });
        canvas.add(Pimg);
    });
}

function BU(name) {
    fabric.Image.fromURL(name, function (img) {
        Bimg = img;
        Bimg.scaleToWidth(blockW);
        Bimg.scaleToHeight(blockH);
        Bimg.set({
            top: playerY,
            left: playerX
        });
        canvas.add(Bimg);
    });
}

window.addEventListener("keydown", plup);
function plup(D) {
    console.log(D);
    keypress = D.keyCode;
    if (keypress == "87") {
        console.log("W");
        BU("wall.jpg");
    }
    if (keypress == "71") {
        console.log("G");
        BU("ground.png");
    }
    if (keypress == "76") {
        console.log("L");
        BU("light_green.png");
    }
    if (keypress == "84") {
        console.log("T");
        BU("trunk.jpg");
    }
    if (keypress == "82") {
        console.log("R");
        BU("roof.jpg");
    }
    if (keypress == "89") {
        console.log("Y");
        BU("yellow_wall.png");
    }
    if (keypress == "68") {
        console.log("D");
        BU("dark_green.png");
    }
    if (keypress == "85") {
        console.log("U");
        BU("unique.png");
    }
    if (keypress == "67") {
        console.log("C");
        BU("cloud.jpg");
    }
    if (keypress == "66") {
        console.log("B");
        BU("unnamed.png");
    }

    if (D.shiftKey == true && keypress == "80") {
        console.log("Plus");
        blockH = blockH + 10;
        blockW = blockW + 10;
        document.getElementById("chi").innerHTML = blockH;
        document.getElementById("cw").innerHTML = blockW;
    }
    if (D.shiftKey == true && keypress == "77") {
        console.log("Minus");
        blockH = blockH - 10;
        blockW = blockW - 10;
        document.getElementById("chi").innerHTML = blockH;
        document.getElementById("cw").innerHTML = blockW;
    }

    if (keypress == "38") {
        console.log("up");
        up();
    }
    if (keypress == "40") {
        console.log("down");
        down();
    }
    if (keypress == "39") {
        console.log("right");
        right();
    }
    if (keypress == "37") {
        console.log("left");
        left();
    }
}

function up() {
    if (playerY >= 0) {
        playerY = playerY - blockH;
        canvas.remove(Pimg);
        PU();
    }
}
function down() {
    if (playerY <= 550) {
        playerY = playerY + blockH;
        canvas.remove(Pimg);
        PU();
    }
}
function right() {
    if (playerX <= 950) {
        playerX = playerX + blockH;
        canvas.remove(Pimg);
        PU();
    }
}
function left() {
    if (playerX >= 0) {
        playerX = playerX - blockH;
        canvas.remove(Pimg);
        PU();
    }
}