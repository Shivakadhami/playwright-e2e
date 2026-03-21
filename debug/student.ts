 export  class Student {
     //properties
        name: string
        age: number
        grade: string
        
        //constructor
        constructor(name: string, age: number, grade: string) {
            this.name = name
            this.age = age
            this.grade = grade
        }
        //method
        getDetails() {
            return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
        }

}