import MobileContainer from "../components/MobileContainer";
import "../styles/login.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <MobileContainer>
      <div className="login-page">
        <h1>
          Signin to your <br />
          PopX account
        </h1>

        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

        <div className="input-group">
          <label>Email Address</label>
          <input type="email" placeholder="Enter email address" />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input type="password" placeholder="Enter password" />
        </div>

        <button className="login-submit" onClick={() => navigate("/profile")}>
          Login
        </button>
      </div>
    </MobileContainer>
  );
}

export default Login;
