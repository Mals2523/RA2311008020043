import { useState } from "react";
import { getAuthToken } from "./notification_app_fe/auth";
import { Log } from "./logging middleware/log";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [githubUsername, setGithubUsername] = useState("");

  const handleSubmit = async () => {
    try {
      if (!name || !email || !rollNo || !accessCode || !mobileNo || !githubUsername) {
        alert("Please fill all fields");
        return;
      }

      const res = await fetch(
        "http://20.207.122.201/evaluation-service/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            name,
            rollNo,
            accessCode,
            mobileNo,
            githubUsername
          })
        }
      );

      if (!res.ok) {
        throw new Error("Register failed");
      }

      const data = await res.json();

      console.log("Register:", data);

      localStorage.setItem("clientID", data.clientID);
      localStorage.setItem("clientSecret", data.clientSecret);

      await getAuthToken(email, name, rollNo, accessCode);

      await Log("frontend", "info", "api", "Register success");

    } catch (err) {
      console.error(err);

      const token = localStorage.getItem("token");
      if (token) {
        await Log("frontend", "error", "api", "Register failed");
      }
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Register</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <br /><br />

      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <br /><br />

      <input placeholder="Roll No" onChange={(e) => setRollNo(e.target.value)} />
      <br /><br />

      <input placeholder="Access Code" onChange={(e) => setAccessCode(e.target.value)} />
      <br /><br />

      <input placeholder="Mobile No" onChange={(e) => setMobileNo(e.target.value)} />
      <br /><br />

      <input placeholder="GitHub Username" onChange={(e) => setGithubUsername(e.target.value)} />
      <br /><br />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default App;