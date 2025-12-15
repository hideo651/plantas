import styles from "./SectionIntro.module.css";
import Planta from "../../assets/planta_01.jpg";

const SectionIntro = () => {
  return (
    <section className={styles.section}>
      <div className={styles.intro}>
        <h1>Melhores plantas para interior.</h1>
        <button className="btnBlack">Compre agora</button>
        <h2> Belas plantas vivas para casas e escritórios.</h2>
        <p>Já fomos mencionados pela imprensa por nosso trabalho</p>
        <div className={styles.clientes}>
          <h2>Globo</h2>
          <h2>Bloomberg</h2>
          <h2>Forbes</h2>
        </div>
        <p>
          Cada conjunto de plantas de interior é manuseado de forma rápida e
          segura antes de ser enviado ao seu destino em embalagens isoladas
          especialmente concebidas.
        </p>
      </div>
      <div className={styles.introImg}>
        <img src={Planta} alt="foto da planta de introdução" />
      </div>
    </section>
  );
};

export default SectionIntro;
