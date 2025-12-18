export default function ContactoForm() {


    return (
        <>
            <form action="/contactos" method="post"
                className="formulario">
                <p>
                    <label>Nombre</label>
                    <input type="text" name="nombre" />
                </p>
                <p>
                    <label>Email</label>
                    <input type="text" name="email" />

                </p>
                <p>
                    <label>Telefono</label>
                    <input type="text" name="telefono" />
            </p>
            <p>
                <label>Comentario</label>
                <textarea name="comentario"></textarea>
            </p >


            <p className="centerar"><input type="submit" value="Enviar" /></p>
        </form >
            
            
            </>

    )
}