import { useState } from "react";

interface ApiResponse {
  accessToken: string;
  tokentype: string;
  expiresIn: number;
}

function App() {
  
  const[name, setName] = useState("");
  const[email, setEmail] = useState("");
  const[rollNo, setRollNo] = useState("");
  const[clientID, setClientID] = useState("");
  const[accessCode, setAccessCode] = useState("");
  const[clientSecret, setClientSecret] = useState("");
  
  const handleSubmit = async () => {
    try {
      const form = { 
        name, 
        email, 
        rollNo, 
        clientID, 
        accessCode, 
        clientSecret 
      };
      const res = await fetch(
        "http://20.207.122.201/evaluation-service/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        }
      );

      const data: ApiResponse = await res.json();

      console.log(data);

      
      localStorage.setItem("token", data.accessToken);

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="App">
      
      <h2>Name: {name}</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}/>

      <h2>Email: {email}</h2>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        
      />

      <h2>Roll No: {rollNo}</h2>
      <input
        type="text"
        value={rollNo}
        onChange={(e) => setRollNo(e.target.value)}
        
      />

      <h2>Access Code: {accessCode}</h2>
      <input
        type="text"
        value={accessCode}
        onChange={(e) => setAccessCode(e.target.value)}
        
      />
      <h2>Client ID: {clientID}</h2>
      <input
        type="text"
        value={clientID}
        onChange={(e) => setClientID(e.target.value)}
        
      />

      <h2>Client Secret: {clientSecret}</h2>
      <input
        type="text"
        value={clientSecret}
        onChange={(e) => setClientSecret(e.target.value)}
    
      />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}
export default App;





  