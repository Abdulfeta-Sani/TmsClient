import { Temporal } from "@js-temporal/polyfill";
import { Student } from "./models/student.model";
import { isStudent } from "./models/student.model";
import { parseStudent } from "./models/student.model";

const student: Student = {
  id: "STU-001",
  name: "Hana Tadesse",
  enrollmentDate: Temporal.Now.instant(),
};

// student.id = "STU-999"; // Error: Cannot assign to 'id' because it is a read-only property.
// console.log(student.gpa.toFixed(2)); // Error: Object is possibly 'undefined'.
// console.log(student.gpa?.toFixed(2) ?? "Not yet graded");

function processStudent(raw: unknown) {
  if (isStudent(raw)) {
    const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
    console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
  } else {
    console.error("Invalid student data received");
  }
}

// Test the function with valid and invalid data
processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 });
// Prints: Student Hana GPA: 3.70
processStudent(42);
// Prints: Invalid student data received

console.log(parseStudent({ id: "STU-001", name: "Hana" }));
// Prints a valid Student object
parseStudent({ id: 42, name: "Test" });
// Throws: TypeError: Expected id to be a string, received number
