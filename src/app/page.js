import "@/styles/home.css";
export default function Home() {
  
  return ( 

    <main className="holder">
      <div className="homeimg">
        <img src="img/descarga.jpg" alt="estrellas" />
      </div>
      <div className="columnas">
        <div className="bienvenidos">
          <h2>Home</h2>
          <p>Bienvenidos a RomeoCute, tu tienda de
            moda cute favorita. Aquí encontrarás las
            últimas tendencias en ropa y accesorios
            que te harán lucir adorable y a la moda.
            Nuestro compromiso es ofrecerte productos
            de alta calidad que reflejen tu estilo
            único y te hagan sentir especial.
            Explora nuestra colección y descubre
            prendas diseñadas para resaltar tu
            personalidad y encanto. ¡Gracias por
            elegir RomeoCute, donde la moda se
            encuentra con la ternura!</p>
        </div>
        <div className="testimonios">
          <h2>Testimonios</h2>
          <div className="testimonio">
            <span className="cita">Simpemente excelente</span>
            <span className="autor"> Juan Perez </span>

          </div>
        </div>
      </div>
    </main>

  );
}
