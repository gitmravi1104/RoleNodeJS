import api from "../services/api";
import {jwtDecode} from "jwt-decode";

function Login() {
  const login = async () => {
    const res = await api.post("/auth/login", {
      email: "admin@gmail.com",
      password: "admin123"
    });

    const token = res.data.token;
    const decoded = jwtDecode(token);

    localStorage.setItem("token", token);
    localStorage.setItem("role", decoded.role);

    window.location.href = "/";
  };

  return <button onClick={login}>Login</button>;
}

export default Login;
