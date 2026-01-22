export type PersonSummary = {
  id: string;
  publicId: string;
  firstName: string;
  lastName: string;
  fatherId: string | null;
  sex: "M" | "F";
  birthYear: number;
  aboutShort: string | null;
  tags: string[];
};
