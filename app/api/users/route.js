//to make backend file only can use .js or .ts extension not .tsx

//api/student => GET => getAll
//api/students/123 => GET => getByID
//api/students => POST => insert
//api/student/123 => patch => update
//api/students/123 => delete => delete
import { NextResponse } from "next/server";

const data = [
  { name: "arjun", age: 26 },
  { name: "bala", age: 34 },
];

export function GET() {
  return NextResponse.json(data);
}

export function POST() {
  return NextResponse.json({ msg: "Method inserted Succesfully" });
}
