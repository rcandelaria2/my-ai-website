async function askAI() {
  const input = document.getElementById("userInput").value;

  document.getElementById("result").innerText = "Thinking... ⏳";

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_API_KEY"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "user", content: input }
        ]
      })
    });

    const data = await response.json();

    document.getElementById("result").innerText =
      data.choices[0].message.content;

  } catch (error) {
    document.getElementById("result").innerText =
      "Error: " + error.message;
  }
}
