const sectionA = ["Anna", "Brian", "Charlie"];
const sectionB = ["Diana", "Ethan"];

let allStudent = [...sectionA, ...sectionB, "Faith"];
console.log("Allstudents;",(allStudent));

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  owner: {
    name: "Alex",
    age: 30,
  },
};

let {brand, model, year, owner} = car;
let {name, age} = owner;
console.log("Car: ", brand, model, `(${year})`);
console.log("Owner: ",`${name},`, "Age:", age);



const grades = [75, 80, 90];

let updateGrades = grades.map((n) => n + 5 );
console.log("UpdateGrades:", (updateGrades));
