// Author: Charushree S
// Email: charushree2006@gmail.com

const patients = [
  { id: 1, name: "Aarav", age: 22, disease: "Fever" },
  { id: 2, name: "Meera", age: 45, disease: "Diabetes" },
  { id: 3, name: "Rohan", age: 31, disease: "Cold" }
];

patients.push({ id: 4, name: "Nisha", age: 58, disease: "Arthritis" });

let oldestPatient = patients[0];
for (let i = 1; i < patients.length; i++) {
  if (patients[i].age > oldestPatient.age) {
    oldestPatient = patients[i];
  }
}

console.log("Added patient:", patients[patients.length - 1]);
console.log("Oldest patient:", oldestPatient);
