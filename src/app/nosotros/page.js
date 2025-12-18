
import "@/styles/nosotros.css";


export default function Nosotros() {
  return (
    <main className="holder">
      <div className="homeimg"></div>

      <section className="historia">
        <h2>Historia</h2>
        <p>
          ROMEOCUTE nació de una chispa de rebeldía y estilo. En el corazón de
          Buenos Aires, una joven diseñadora con pasión por la moda alternativa
          decidió romper con lo convencional. Cansada de no encontrar ropa que
          reflejara su personalidad auténtica, comenzó a crear sus propias
          prendas en un pequeño taller compartido con amigos artistas.
        </p>
        <p>
          Lo que empezó como un proyecto entre telas, música indie y café, pronto
          se convirtió en una marca con identidad propia. En 2021, con una
          máquina de coser prestada y muchas ganas de expresarse, nació ROMEOCUTE:
          una fusión entre lo romántico, lo urbano y lo audaz.
        </p>
        <p>
          Desde entonces, la marca ha crecido sin perder su esencia: ropa con
          actitud, para quienes se visten con el alma. Cada colección es una
          declaración de estilo, una invitación a ser vos mismo sin pedir permiso.
        </p>
        <p>
          Nuestro equipo está compuesto por profesionales dedicados que trabajan
          arduamente para garantizar la satisfacción de nuestros clientes. Desde
          nuestros humildes comienzos, hemos expandido nuestra flota y servicios
          para abarcar una amplia gama de necesidades de moda y expresión.
        </p>
      </section>

      <section className="personas">
        <h2>Staff</h2>
        <div className="personas">
          <div className="persona">
            <img src="img/araki.jpg" alt="Juan Gomez" />
            <h5>Juan Gomez</h5>
            <h6>Gerente General</h6>
            <p>
              Con más de 20 años de experiencia en la industria de la moda, Juan
              lidera nuestro equipo con dedicación y visión estratégica.
            </p>
          </div>

          <div className="persona">
            <img src="img/anna-witour.jpg  " alt="Maria Gomez" />
            <h5>Maria Gomez</h5>
            <h6>Jefa de Operaciones</h6>
            <p>
              Maria es responsable de coordinar nuestras operaciones diarias,
              asegurando que cada envío se realice de manera eficiente y puntual.
            </p>
          </div>

          <div className="persona">
            <img src="img/oda.jpg" alt="Carlos Lopez" />
            <h5>Carlos Lopez</h5>
            <h6>Supervisor de Flota</h6>
            <p>
              Carlos supervisa el mantenimiento y la gestión de nuestra flota de
              maquinarias, garantizando la seguridad y confiabilidad en cada
              bordado.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
