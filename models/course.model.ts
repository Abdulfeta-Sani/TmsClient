import { Temporal } from "@js-temporal/polyfill";
import { describeEnrollment } from "./enrollment.model";
export interface Course {
  readonly id: string;
  title: string;
  capacity: number;
  startDate?: Temporal.PlainDate;
}

// model the course status with a discriminated union
export type CourseStatus =
  | { status: "DRAFT"; createdBy: string; createdAt: Temporal.Instant }
  | { status: "PUBLISHED"; publishedAt: Temporal.Instant; syllabus: string }
  | {
      status: "ACTIVE";
      enrolledCount: number;
      startDate: Temporal.PlainDate;
    }
  | {
      status: "ARCHIVED";
      archivedAt: Temporal.Instant;
      finalEnrollmentCount: number;
    }
  | { status: "CANCELLED"; reason: string; cancelledAt: Temporal.Instant };

// writing the exhaustive Handler function for the discriminated union
export function describeCourse(Course: CourseStatus): string {
  switch (Course.status) {
    case "DRAFT":
      return `created by ${Course.createdBy} at ${Course.createdAt}`;
    case "PUBLISHED":
      return `published at ${Course.publishedAt} with syllabus: ${Course.syllabus}`;
    case "ACTIVE":
      return `active with ${Course.enrolledCount} students, starting on ${Course.startDate}`;
    case "ARCHIVED":
      return `archived at ${Course.archivedAt} with final enrollment of ${Course.finalEnrollmentCount}`;
    case "CANCELLED":
      return `cancelled due to: ${Course.reason} at ${Course.cancelledAt}`;
    default: {
      const _check: never = Course;
      throw new Error(`Unhandled status: ${JSON.stringify(_check)}`);
    }
  }
}
