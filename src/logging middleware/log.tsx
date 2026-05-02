
type LogLevel = "debug" | "info" | "warn" | "error" | "fatal";
type Stack = "frontend" | "backend";

export const Log = async (
  stack: Stack,
  level: LogLevel,
  pkg: string,
  message: string
) => {
  try {
    const token = localStorage.getItem("token");

    await fetch("http://20.207.122.201/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message
      })
    });

  } catch (err) {
    console.error("Logging failed", err);
  }
};

export interface ApiResponse {
  accessToken: string;
  tokentype: string;
  expiresIn: number;
}
