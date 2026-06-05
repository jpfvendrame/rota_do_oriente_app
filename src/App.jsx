import { useState, useEffect } from "react";
import LoginScreen from "./LoginScreen";
import RegisterScreen from "./RegisterScreen";
import PostRegisterCliente from "./PostRegisterCliente";
import PostRegisterRestaurante from "./PostRegisterRestaurante";
import HomeCliente from "./HomeCliente";
import HomeRestaurante from "./HomeRestaurante";

export default function App() {
  const [tela, setTela] = useState("login");
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const salvo = localStorage.getItem("usuario");
    if (salvo) {
      const data = JSON.parse(salvo);
      setUsuario(data);
      if (data.id_class === "restaurante") {
        setTela("homeRestaurante");
      } else {
        setTela("homeCliente");
      }
    }
  }, []);

  function handleLoginSucesso(data) {
    localStorage.setItem("usuario", JSON.stringify(data));
    setUsuario(data);
    if (data.id_class === "restaurante") {
      setTela("homeRestaurante");
    } else {
      setTela("homeCliente");
    }
  }

  function handleSair() {
    localStorage.removeItem("usuario");
    setUsuario(null);
    setTela("login");
  }

  if (tela === "register") {
    return (
      <RegisterScreen
        onNavigateToLogin={() => setTela("login")}
        onNavigateToPostRegister={(data) => {
          setUsuario(data);
          setTela("postRegister");
        }}
        onNavigateToPostRegisterRestaurante={(data) => {
          setUsuario(data);
          setTela("postRegisterRestaurante");
        }}
      />
    );
  }

  if (tela === "postRegister") {
    return (
      <PostRegisterCliente
        userData={usuario}
        onFinish={() => setTela("login")}
      />
    );
  }

  if (tela === "postRegisterRestaurante") {
    return (
      <PostRegisterRestaurante
        userData={usuario}
        onFinish={() => setTela("login")}
      />
    );
  }

  if (tela === "homeCliente") {
    return <HomeCliente usuario={usuario} onSair={handleSair} />;
  }

  if (tela === "homeRestaurante") {
    return <HomeRestaurante usuario={usuario} onSair={handleSair} />;
  }

  return (
    <LoginScreen
      onNavigateToRegister={() => setTela("register")}
      onLoginSucesso={handleLoginSucesso}
    />
  );
}