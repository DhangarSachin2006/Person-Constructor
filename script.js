// Constructor function for Person
function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Add a method to the prototype
Person.prototype.displayInfo = function() {
  console.log(`Name: ${this.name}, Age: ${this.age}`);
};

// Create two instances of Person
const person1 = new Person("Alice", 22);
const person2 = new Person("Bob", 25);

// Display their names and ages
person1.displayInfo();
person2.displayInfo();
