export const getAuthToken = async (
  email: string,
  name: string,
  rollNo: string,
  accessCode: string
) => {
  try {
    const res = await fetch(
      "http://20.207.122.201/evaluation-service/auth",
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
          clientID: localStorage.getItem("clientID") || "",
          clientSecret: localStorage.getItem("clientSecret") || ""
        })
      }
    );

    if (!res.ok) throw new Error("Auth failed");

    const data = await res.json();

    console.log("Auth:", data);

    
    localStorage.setItem("token", data.access_token);

  } catch (err) {
    console.error(err);
  }
};