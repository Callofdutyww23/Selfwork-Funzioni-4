function verificaPalindroma(str) {
    
    
    str = str.replace(/\W/g, "").toLowerCase();

    
    let strInvertita = str.split("").reverse().join("");

    
    return str === strInvertita;
}

console.log(verificaPalindroma("i topi non avevano nipoti"));