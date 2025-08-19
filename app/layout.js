// This is layout section
import "./globals.css";

export const metadata = {
  title: "To-Do",
  description: "Simple To-Do app in Next.js (App Router)",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="shell">{children}</main>
      </body>
    </html>
  );
}
