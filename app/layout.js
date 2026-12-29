import "./globals.css";
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body id="home">{children}</body>
    </html>
  );
}
