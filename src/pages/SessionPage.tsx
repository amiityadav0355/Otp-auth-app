import { useLocation, useNavigate } from "react-router-dom";
import { useMemo } from "react";
import { useSessionTimer } from "../hooks/useSessionTimer";
import { logEvent } from "../services/analytics";
import { clearSessionTimer } from "../hooks/useSessionTimer";


function SessionPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  const duration = useSessionTimer();

  const formatted = useMemo(() => {
    const totalSeconds = Math.floor(duration / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  }, [duration]);

  const handleLogout = () => {
    clearSessionTimer(); // remove stored start time
    logEvent("LOGOUT", { email });
    navigate("/");
  };

  return (
    <div className="center-container">
      <div className="card">
        <h2>Session Active</h2>
        <p>Duration: {formatted}</p>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default SessionPage;
