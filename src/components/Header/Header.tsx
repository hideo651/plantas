import styles from "./Header.module.css";
import Icon from "../../assets/iconBlack.svg";
import User from ".//../../assets/user.svg";
import Lupa from "../../assets/lupa.svg";
import Cart from "../../assets/cart.svg";

const Header = () => {
  return (
    <>
      <header className={`${styles.header} container`}>
        <div className={styles.logo}>
          <a href="/">
            {" "}
            <img src={Icon} alt="logo" />
          </a>
        </div>
        <nav className={styles.links}>
          <ul>
            <li>
              <a href="">Plantas</a>
            </li>
            <li>
              <a href="">Para escritórios</a>
            </li>
            <li>
              <a href="">Cuidados com as plantas</a>
            </li>
            <li>
              <a href="">Sobre</a>
            </li>
          </ul>
        </nav>
        <ul className={styles.icons}>
          <li>
            <img src={Lupa} alt="" />
          </li>
          <li>
            <img src={User} alt="" />
          </li>
          <li>
            <img src={Cart} alt="" />
          </li>
        </ul>
      </header>
    </>
  );
};

export default Header;
