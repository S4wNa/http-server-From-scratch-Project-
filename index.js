async function getServer(port) {
  try {
    const url = `http://127.0.0.1:${port}/users`;
    const data = {
      name: "Argo",
    };
    const request = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const text = await request.text();
    console.log(text);
  } catch {
    console.error("Unexpected Error couldn't send to server");
  }
}
getServer(4221);
