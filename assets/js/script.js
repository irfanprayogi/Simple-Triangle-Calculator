function luas() {
  let alas = document.getElementById("alas").value;
  let tinggi = document.getElementById("tinggi").value;

  if (alas === "" || tinggi === "") {
    alert("Masukkan nilai alas dan tinggi terlebih dahulu!");
    return;
  }

  let hasil = 0.5 * alas * tinggi;
  document.getElementById("luas").innerHTML = hasil;
}

function ResetLuas() {
  document.getElementById("alas").value = "";
  document.getElementById("tinggi").value = "";
  document.getElementById("luas").innerHTML = "";
}

function keliling() {
  let A = document.getElementById("A").value;
  let B = document.getElementById("B").value;
  let C = document.getElementById("C").value;

  if (A === "" || B === "" || C === "") {
    alert("Masukkan semua sisi terlebih dahulu!");
    return;
  }

  let hasil = parseFloat(A) + parseFloat(B) + parseFloat(C);
  document.getElementById("keliling").innerHTML = hasil;
}

function ResetKeliling() {
  document.getElementById("A").value = "";
  document.getElementById("B").value = "";
  document.getElementById("C").value = "";
  document.getElementById("keliling").innerHTML = "";
}
