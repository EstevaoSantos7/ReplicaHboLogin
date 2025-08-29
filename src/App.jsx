import { FaExternalLinkAlt, FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import "./App.css";
import logo from './images/logo.avif'
import { BsFillChatDotsFill, BsTwitterX } from "react-icons/bs";
function App() {
  return (
    <>
      <header>
        <nav>
          <img className="image" src={logo} alt="" />
          <h1 className="cadastro">Cadastrar-se agora</h1>
        </nav>

      </header>
      <div className="containerConteudo">
        <h1 className="entrar">Entrar</h1>
        <p className="msgBoba">Digite seu endereço de e-mail para continuar</p>
        <form action="">
          <div className="email">
            <label htmlFor="">Endereço de e-mail</label>
            <input type="email" />
          </div>
          <a href="" className="botaoContinuar">Continuar</a>
        </form>
        <div className="caixaInfo">
          <h3>Ainda não tem HBO Max?</h3>
          <span>Se você acessa a HBO Max por um provedor de TV,<br  /> celular ou internet,<a href="">crie uma conta HBO Max</a>.</span>

        </div>
        <a className="linkzin" href="">Precisa de ajuda para entrar ? <FaExternalLinkAlt color="#1b81ff" /></a>

      </div>
      <footer>
        <div className="leftCaixa">
          <div className="icons">
            <FaYoutube size={20}  className="icon" />
            <BsTwitterX size={20}  className="icon" />
            <FaFacebookF size={20}  className="icon" />
            <FaInstagram size={20}  className="icon" />
            <FaTiktok size={20}  className="icon" />
          </div>
          <p className="termos">© 2025 WarnerMedia Direct, LLC. Todos os direitos reservados.</p>
        </div>
        <div className="rigthCaixa">
          <a href="">Acessibilidade</a>
          <a href="">Gerir cookies</a>
          <a href="">Política de Privacidade</a>
          <a href=""> Termos de Uso</a>
          <a href="">Informações </a>
          <a href="">Just Want HBO? </a>
          <a href="">Ajuda</a>
        </div>
      </footer>
      <div className="botaoSms">
        <BsFillChatDotsFill color="#fff" size={30} />
      </div>
    </>
  );
}

export default App;
