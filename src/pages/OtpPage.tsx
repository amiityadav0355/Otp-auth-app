import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  validateOtp,
  getOtpExpiry,
  generateOtp,
} from "../services/otpManager";
import { logEvent } from "../services/analytics";

function OtpPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [attemptsLeft, setAttemptsLeft] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isExpired, setIsExpired] = useState(false);

  /* -------------------- Countdown Logic -------------------- */

  useEffect(() => {
    if (!email) return;

    const updateTimer = () => {
      const expiry = getOtpExpiry(email);
      if (!expiry) return;

      const remaining = Math.max(
        0,
        Math.floor((expiry - Date.now()) / 1000)
      );

      setTimeLeft(remaining);

      if (remaining === 0) {
        setIsExpired(true);
      } else {
        setIsExpired(false);
      }
    };

    updateTimer(); // initial call

    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [email]);

  /* -------------------- Verify OTP -------------------- */

  const handleVerify = () => {
    const result = validateOtp(email, otp);

    if (result.success) {
      logEvent("OTP_SUCCESS", { email });
      navigate("/session", { state: { email } });
    } else {
      logEvent("OTP_FAILED", { email, reason: result.reason });

      setError(result.reason);
      setAttemptsLeft(result.attemptsLeft);
    }
  };

  /* -------------------- Resend OTP -------------------- */

  const handleResend = () => {
    const newOtp = generateOtp(email);
    logEvent("OTP_RESENT", { email });

    console.log("New OTP:", newOtp);

    // Reset states
    setOtp("");
    setError("");
    setAttemptsLeft(null);
    setIsExpired(false);
  };

  /* -------------------- UI -------------------- */

  return (
    <div className="center-container">
      <div className="card">
        <h2>Enter OTP</h2>

        {!isExpired && (
          <p className={timeLeft <= 10 ? "danger" : ""}>
            OTP expires in: {timeLeft}s
          </p>
        )}

        {isExpired && (
          <p className="danger">OTP Expired</p>
        )}

        <input
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          maxLength={6}
          placeholder="Enter 6-digit OTP"
          disabled={isExpired}
        />

        <button
          onClick={handleVerify}
          disabled={isExpired}
        >
          Verify
        </button>

        {isExpired && (
          <button
            onClick={handleResend}
            style={{ marginTop: "10px" }}
          >
            Resend OTP
          </button>
        )}

        {error && <p className="error">{error}</p>}

        {attemptsLeft !== null && attemptsLeft > 0 && (
          <p>Attempts left: {attemptsLeft}</p>
        )}

        {attemptsLeft === 0 && (
          <p className="danger">No attempts left</p>
        )}
      </div>
    </div>
  );
}

export default OtpPage;
