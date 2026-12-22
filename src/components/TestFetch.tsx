import { useEffect, useState } from "react";

export default function TestFetch() {
  const url = "https://jsonplaceholder.typicode.com/posts/1";
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`/api/fetch?name=${url}`)
      .then((response) => {
        if (!response.ok) throw new Error("Request failed");
        return response.json();
      })
      .then((data: { message: string }) => setMessage(data.message))
      .catch(console.error);
  }, []);

  return <p>{JSON.stringify(message) || "Loading..."}</p>;
}
