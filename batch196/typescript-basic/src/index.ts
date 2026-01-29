let myName: any = "John Doe";
myName = 25;
console.log("My name is:", myName);
const isTeacher = true;

let arr: any[] = [];
arr[0] = "Hello";
arr[1] = 100;
arr[2] = false;
console.log("Array contents:", arr);
let arr2 = ["camera", "laptop"];

let user = {
  name: "Alice",
  age: 30,
};

interface Tuser {
  id: number;
  name: string;
  phone: string;
  email: string;
}

let customer: Tuser = {
  id: 1,
  name: "Bob",
  phone: "1234567890",
  email: "nhan@gmail.comm",
};

interface TuserAdmin extends Tuser {
  roleL: string;
}
let admin: TuserAdmin = {
  id: 1,
  name: "Nhan",
  phone: "1234567890",
  email: "bob@gmail.comm",
  roleL: "manager",
};
