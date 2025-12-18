
import "@/styles/globals.css";

import Nav from "@/components/nav";


export const metadata = {
  title: "RomeoCute",
  description: "the best cute fashion store ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body >
        <header>
          <div className="holder">
            <div className="logo">
              <img src="/img/con luzz.png" alt="Logo" width="100" alt="RomeoCute Logo" />
              <h1>RomeoCute</h1>
            </div>
          </div>
        </header>
        <Nav/>


        {children}
        <footer>
          <h3>Derechos reservados, RomeoCute Año</h3>
        </footer>

      </body>
    </html>
  );
}
