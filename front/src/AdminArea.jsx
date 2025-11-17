import { useEffect, useState } from "react";
import axios from "axios";

const AdminArea = ({ token }) => {
  const [message, setMessage] = useState("Checking admin access...");

  useEffect(() => {
    if (!token) return;
    axios
      .get("http://localhost:3000/admin", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setMessage(res.data.message))
      .catch((err) => {                   
        console.log(err)              /* 5 */
        let status = "";
        let msg = "";

        /* 6 */
        if (err && err.response) {
          status = err.response.status;
          if (err.response.data) {
            msg = err.response.data.message;
          }
        }

        /* 7 */
        setMessage(`Access denied (${status} ${msg})`);
      });
  }, [token]);

  return (
    <div>
      <h3>Admin Area (role-based)</h3>
      <p>{message}</p>
      <p style={{ color: "#666", fontSize: 13 }}>
        This page requires a token with <code>role: 'admin'</code>.
      </p>
    </div>
  );
};

export default AdminArea;
