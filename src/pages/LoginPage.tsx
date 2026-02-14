import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateOtp } from "../services/otpManager";
import { logEvent } from "../services/analytics";
import { validateGmail } from "../services/validation";


function LoginPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

const handleSendOtp = () => {
  const validationError = validateGmail(email);

  if (validationError) {
    setError(validationError);
    return;
  }

  setError("");

  const otp = generateOtp(email);
  logEvent("OTP_GENERATED", { email });

  console.log("Generated OTP:", otp);

  navigate("/otp", { state: { email } });
};


  return (
    <div className="center-container">
      <div className="card">
        <h2>Login</h2>

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
        />

        {error && <p className="error">{error}</p>}

        <button onClick={handleSendOtp}>Send OTP</button>
      </div>
    </div>
  );
}

export default LoginPage;
