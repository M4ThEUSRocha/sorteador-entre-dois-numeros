function generateNumber() {

    const first = Math.ceil(document.querySelector(".first-input").value)
    const second = Math.floor(document.querySelector(".second-input").value)

    if (first >= second) {
        alert ("O valor mínimo tem que ser MENOR  que o valor MÁXIMO")
    }

    else{
    const result = Math.floor(Math.random() * (second - first + 1)) + first;

    alert(result)
    }
}