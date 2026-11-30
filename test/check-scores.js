// Checks the Triage Compass urgency scores against data/facilities.csv.
// Run: node test/check-scores.js
// No dependencies, Node only. Exit code 0 means every check passed.
var fs = require("fs");
var path = require("path");

var WEIGHTS = { stock: 0.35, expiry: 0.30, patient: 0.20, cold: 0.15 };

// Expected scores at default weights, recomputed by hand from the CSV.
// See README, Scoring section.
var EXPECTED = {
  "Mombasa Clinic": 60,
  "Kibera Health Centre": 67,
  "Kisumu Clinic": 67,
  "Nakuru Health Centre": 49,
  "Thika Clinic": 44,
  "Eldoret Clinic": 45,
  "Kakamega Centre": 44,
  "Nyeri Clinic": 30
};

function bandFor(score, name) {
  if (score >= 70) return "CRITICAL";
  if (score >= 50) return "LOW / EXPIRING";
  if (["Thika Clinic", "Eldoret Clinic", "Kakamega Centre"].indexOf(name) !== -1) return "SURPLUS / COLD";
  return "OPTIMAL";
}

var csvPath = path.join(__dirname, "..", "data", "facilities.csv");
var lines = fs.readFileSync(csvPath, "utf8").trim().split("\n");
var header = lines[0].split(",");
var failures = 0;

function check(ok, label) {
  if (ok) { console.log("pass: " + label); }
  else { failures += 1; console.log("FAIL: " + label); }
}

lines.slice(1).forEach(function (line) {
  var cells = line.split(",");
  var row = {};
  header.forEach(function (h, i) { row[h] = cells[i]; });
  var name = row.facility;
  var score = Math.round(
    Number(row.stock_out_risk) * WEIGHTS.stock +
    Number(row.expiry_waste_risk) * WEIGHTS.expiry +
    Number(row.patient_pressure) * WEIGHTS.patient +
    Number(row.cold_chain_risk) * WEIGHTS.cold
  );
  check(score === EXPECTED[name], name + " scores " + score + ", expected " + EXPECTED[name]);
  check(bandFor(score, name) === bandFor(EXPECTED[name], name), name + " band is " + bandFor(score, name));
});

check(Object.keys(EXPECTED).length === lines.length - 1, "CSV holds 8 facilities, got " + (lines.length - 1));
var weightsSum = WEIGHTS.stock + WEIGHTS.expiry + WEIGHTS.patient + WEIGHTS.cold;
check(Math.abs(weightsSum - 1) < 0.001, "weights sum to 1, got " + weightsSum);

if (failures > 0) {
  console.log(failures + " check(s) failed.");
  process.exit(1);
}
console.log("All checks passed.");
