// Author: Charushree S
// Email: charushree2006@gmail.com

const patients = [
  { id: 1, name: "Aarav", age: 22, disease: "Fever" },
  { id: 2, name: "Meera", age: 45, disease: "Diabetes" },
  { id: 3, name: "Rohan", age: 31, disease: "Cold" },
  { id: 4, name: "Nisha", age: 58, disease: "Arthritis" }
];

for (let i = 0; i < patients.length; i++) {
  if (patients[i].age < 30) {
    continue;
  }
  console.log(`Patient ${patients[i].id}: ${patients[i].name}, Age: ${patients[i].age}`);
  if (patients[i].age > 50) {
    break;
  }
}
