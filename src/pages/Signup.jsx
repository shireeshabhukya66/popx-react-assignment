import MobileContainer from "../components/MobileContainer";
import "../styles/signup.css";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <MobileContainer>
      <div className="signup-page">
        <h1>
          Create your <br />
          PopX account
        </h1>

        <div className="input-group">
          <label>Full Name*</label>
          <input type="text" placeholder="Marry Doe" />
        </div>

        <div className="input-group">
          <label>Phone number*</label>
          <input type="text" placeholder="Marry Doe" />
        </div>

        <div className="input-group">
          <label>Email address*</label>
          <input type="email" placeholder="Marry Doe" />
        </div>

        <div className="input-group">
          <label>Password*</label>
          <input type="password" placeholder="Marry Doe" />
        </div>

        <div className="input-group">
          <label>Company name</label>
          <input type="text" placeholder="Marry Doe" />
        </div>

        <div className="agency-section">
          <p>Are you an Agency?*</p>

          <label>
            <input type="radio" name="agency" defaultChecked />
            Yes
          </label>

          <label>
            <input type="radio" name="agency" />
            No
          </label>
        </div>

        <button className="signup-btn" onClick={() => navigate("/profile")}>
          Create Account
        </button>
      </div>
    </MobileContainer>
  );
}

export default Signup;
