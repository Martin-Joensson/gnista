import { useEffect, useState } from "react";

export default function Greet() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/greet?name=world")
      .then((response) => {
        if (!response.ok) throw new Error("Request failed");
        return response.json();
      })
      .then((data: { message: string }) => setMessage(data.message))
      .catch(console.error);
  }, []);

  return <p>{message || "Loading..."}</p>;
}
