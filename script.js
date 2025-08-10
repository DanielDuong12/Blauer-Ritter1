let x = 0;
let left = 100;
let bottom = 250;


document.onkeydown = checkKey;

function checkKey(e) {

     if (e.keyCode == '38') {
        // up arrow
        bottom += 5;
        moveCharacter();
        Ritter1.style.bottom = `${bottom}px`;
    }
    else if (e.keyCode == '40') {
        // down arrow
        bottom -= 5;
        moveCharacter();
        Ritter1.style.bottom = `${bottom}px`;
    }
    else if (e.keyCode == '37') {
        // left arrow
        left -= 5;
        moveCharacter();
        Ritter1.style.left = `${left}px`;
    }
    else if (e.keyCode == '39') {
        // right arrow
        left += 5;
        moveCharacter();
        Ritter1.style.left = `${left}px`;
    }
}

function moveCharacter() {
    Ritter1.style.objectPosition = `-${x * 300}px`;
    x++;

    if (x == 8) {
        x = 0;
    }
}