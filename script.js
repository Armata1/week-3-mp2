function searchWord() {
    let sentence = document.getElementById("sentence").value;
    let word = document.getElementById("word").value;

    if (sentence.includes(word)) {
        document.getElementById("output").textContent = "Found";
    } else {
        document.getElementById("output").textContent = "Not Found";
    }
}