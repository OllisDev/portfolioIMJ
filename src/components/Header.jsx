import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import imgBlock from "../assets/img/block.svg";

/**
 * Componente del encabezado de la página
 *
 * @returns {JSX.Element} Encabezado de la página
 */
function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef(null);
  const closeMenu = () => setIsOpen(false);

  /**
   * Cierra el menú al pulsar en cualquier parte de la pantalla fuera del encabezado
   */
  useEffect(() => {
    // solo escucha los clics mientras el menú está abierto
    if (!isOpen) return;

    const handlePointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    // elimina el evento al cerrarse el menú
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  return (
    <div className="header-container">
      <header ref={headerRef}>
        <button
          className="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Abrir menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav>
          <ul className={isOpen ? "is-open" : ""}>
            <li>
              <Link to="/" onClick={closeMenu}>
                <img src={imgBlock} alt="" className="img-block"></img>
                Inicio
              </Link>
            </li>

            <li>
              <Link to="/proyectos" onClick={closeMenu}>
                <img src={imgBlock} alt="" className="img-block"></img>
                Proyectos
              </Link>
            </li>

            <li>
              <Link to="/sobre-mi" onClick={closeMenu}>
                <img src={imgBlock} alt="" className="img-block"></img>
                Sobre mí
              </Link>
            </li>

            <li>
              <Link to="/contacto" onClick={closeMenu}>
                <img src={imgBlock} alt="" className="img-block"></img>
                Contacto
              </Link>
            </li>
          </ul>
        </nav>
      </header>
    </div>
  );
}
export default Header;
