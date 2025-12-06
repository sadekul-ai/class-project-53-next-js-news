
import Footer from "../components/shared/Footer";
import Navber from "../components/shared/Navber";
import "./globals.css";



export const metadata = {
  title: "News Paper",
  description: "Continue update the latest news",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        <Navber></Navber>
        {children}
        <Footer></Footer>
      </body>
    </html>
  );
}
