function calcola() {
    let vendite = [
        [220, 310],
        [230, 280]
    ];

let inc = [1.20, 1.05];

let dopo = [
  [ vendite[0][0] * inc[0], vendite[0][1] * inc[0] ],
  [ vendite[1][0] * inc[1], vendite[1][1] * inc[1] ]
];

let output = "";

output += "<h3>Prima:</h3>";
output += "Mercato 1 → A: " + vendite[0][0] + "  B: " + vendite[0][1] + "<br>";
output += "Mercato 2 → A: " + vendite[1][0] + "  B: " + vendite[1][1] + "<br><br>";

output += "<h3>Dopo:</h3>";
output += "Mercato 1 → A: " + dopo[0][0] + "  B: " + dopo[0][1] + "<br>";
output += "Mercato 2 → A: " + dopo[1][0] + "  B: " + dopo[1][1] + "<br>";

document.getElementById("output").innerHTML = output;

}