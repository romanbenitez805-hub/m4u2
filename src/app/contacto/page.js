import "@/styles/contacto.css";

import ContactoForm from "@/components/ContactosForm";


export const metadata = {
    title: "Contactos :: RomeoCute",
    description: "Página de contacto de RomeoCute",
  };


  export default function Contactoctos() {


    return (
        <main className="holder Contacto">
            <div className="columna">
                <h2>Completa el siguiente formulario</h2>
                {/*poner el componente de formulario*/}

                
            <ContactoForm/>


            </div>
            <div className="columna datos">
                <h2>Otras vías de contacto</h2>
                <p> Tambien puede contactarse con nosotros usando los siguientes medios:</p>
                <ul>
                    <li>Teléfono: 123-456-7890</li>
                    <li>Email: contacto@romecute.com</li>
                    <li>Dirección: Calle Falsa 123, Ciudad, País</li>
                    <li>Twitter: @RomeoCute</li>
                    <li>Instagram: @RomeoCute</li>

                </ul>
            </div>
        </main>
    );
  }