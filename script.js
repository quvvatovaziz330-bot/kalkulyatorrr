let ekran = document.getElementById("ekran");

function bos(td) {
    let qiymat = td.innerText;

    if (qiymat === "C") {
        ekran.value = "";
    } else {
        ekran.value += qiymat;
    }
}

function hisobla() {
    try {
        ekran.value = eval(ekran.value);
    } catch (e) {
        ekran.value = "Xato!";
    }
}
