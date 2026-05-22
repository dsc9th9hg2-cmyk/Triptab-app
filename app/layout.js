import "./globals.css";

export const metadata = {
  title: "TripTab | Split the trip. Settle the tab.",
  description:
    "TripTab helps groups track shared travel expenses, split costs fairly, and settle balances without the post-vacation spreadsheet scramble.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
