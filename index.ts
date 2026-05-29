import { Temporal } from "@js-temporal/polyfill";
import { Student } from "./models/student.model";
const student: Student = {
  id: "STU-001",
  name: "Hana Tadesse",
  enrollmentDate: Temporal.Now.instant(),
};

student.id = "STU-999"; // Error: Cannot assign to 'id' because it is a read-only property.
console.log(student.gpa.toFixed(2)); // Error: Object is possibly 'undefined'.
console.log(student.gpa?.toFixed(2) ?? "Not yet graded");
