export type MonthlyReadingEntry = {
  bookTitle: string;
};

export type ReadingMonth = {
  id: string;
  label: string;
  books: MonthlyReadingEntry[];
};

// Add the books spent time with under the relevant month.
export const readingMonths: ReadingMonth[] = [
  {
    id: "2026-11",
    label: "November 2026",
    books: [],
  },
];
