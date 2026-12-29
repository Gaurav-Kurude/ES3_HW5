// Question 1
const createObjectWithDynamicField = (key, value) => ({ [key]: value });
console.log(createObjectWithDynamicField("name", "Alice"));
// Output: { name: "Alice" }
console.log(createObjectWithDynamicField("age", 25));
// Output: { age: 25 }

// Question 2
const addObjectField = (obj, key, value) => ({ ...obj, [key]: value });
console.log(addObjectField({ name: "Bob", age: 30 }, "city", "New York"));
// Output: { name: "Bob", age: 30, city: "New York" }
console.log(addObjectField({ fruit: "apple", color: "red" }, "quantity", 3));
// Output: { fruit: "apple", color: "red", quantity: 3 }

// Question 3
const addObjField = (obj, key, value) => ({ ...obj, [key]: value });
console.log(
  addObjField(
    { productName: "Side Table", color: "Walnut Brown" },
    "inStock",
    true,
  ),
);
// Output: {productName: "Side Table", color: "Walnut Brown", inStock: true}
console.log(
  addObjField(
    { productName: "Dining Table", color: "White" },
    "inStock",
    false,
  ),
);
// Output: {productName: "Dining Table", color: "White", inStock: false}

// Question 4
const updateObjectField = (obj, key, value) => ({ ...obj, [key]: value });
console.log(updateObjectField({ name: "Charlie", age: 28 }, "age", 29));
// Output: {name: "Charlie", age: 29 }
console.log(
  updateObjectField({ city: "Paris", country: "France" }, "country", "Spain"),
);
// Output: {city: "Paris", country: "Spain" }

// Question 5
const updateProductObject = (obj, key, value) => ({ ...obj, [key]: value });
console.log(
  updateProductObject(
    { productName: "Side Table", inStock: true },
    "inStock",
    false,
  ),
);
// Output: {productName: "Side Table", inStock: false }
console.log(
  updateProductObject(
    { productName: "Dining Table", color: "White", inStock: false },
    "inStock",
    true,
  ),
);
// Output: {productName: "Dining Table", color: "White", inStock: true}

// Question 6
const generateObject = (...args) => {
  let obj = {};

  for (let i = 0; i < args.length; i += 2) {
    obj[args[i]] = args[i + 1];
  }

  return obj;
};
console.log(generateObject("animal", "Dog", "sound", "Bark"));
// Output: { animal: "Dog", sound: "Bark" }
console.log(generateObject("fruit", "Banana", "color", "Yellow"));
// Output: { fruit: "Banana", color: "Yellow" }

// Question 7
const generateObj = (...args) => {
    let obj = {};
    for(let i =0; i < args.length; i += 2){
        obj[args[i]] = args[i + 1];
    }
    return obj;
}
console.log(generateObj("mealType", "Lunch", "meal", "Rice-Dal", "calorie", "200 Cal"));
// Output: { mealType: "Lunch", meal: "Rice-Dal", calorie: "200 Cal" }
console.log(generateObj("mealType", "Dinner", "meal", "Chapati-Dal", "calorie", "180 Cal"));
// Output: { mealType: "Dinner", meal: "Chapati-Dal", calorie: "180 Cal" }

// Question 8
const createNewObjectWithDynamicField = (...args) => {
    let obj = {};
    for(let i =0; i < args.length; i += 2){
        obj[args[i]] = args[i+1];
    }
    return obj
}
console.log(createNewObjectWithDynamicField("name", "Maze", "favColor", "Pink", "isMarried", false));
// Output: { name: "Maze", favColor: "Pink", isMarried: false }
console.log(createNewObjectWithDynamicField("age", 35, "hobby", "Cooking", "isMarried", true));
// Output: { age: 35, hobby: "Cooking", isMarried: true }
