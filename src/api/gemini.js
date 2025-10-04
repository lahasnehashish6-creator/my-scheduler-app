/**
 * Sends a prompt to the OpenAI API and returns the response.
 * @param {string} prompt - The full prompt to send to the AI model.
 * @returns {string} The text response from the AI or an error message.
 */
export async function runAIAnalysis(prompt) {
  // 1. Securely load the API Key from the .env.local file.
  // This is the standard way to handle secret keys in a Vite project.
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY; 

  // 2. Check if the API key was loaded successfully.
  // If not, this message will be displayed in the UI.
  if (!apiKey) {
    console.error("VITE_OPENAI_API_KEY is not set in .env.local file");
    return "Error: OpenAI API key is not configured. Please check your .env.local file and restart the server.";
  }
  
  // 3. Define the official OpenAI API endpoint for chat models.
  const url = `https://api.openai.com/v1/chat/completions`;

  // 4. Make the API call using the browser's fetch function.
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // The API key must be sent in the "Authorization" header with "Bearer".
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo", // Use the fast and reliable gpt-3.5-turbo model.
        messages: [{ role: "user", content: prompt }],
      }),
    });

    // 5. Handle any errors from the API (e.g., invalid key, billing issues).
    if (!response.ok) {
      const errorData = await response.json();
      return `Error: Could not get a response from OpenAI. ${errorData.error?.message}`;
    }

    // 6. Extract and return the successful text response from the AI.
    const data = await response.json();
    return data.choices[0].message.content;

  } catch (error) {
    // This catches network errors (e.g., no internet connection).
    return `Error: A network error occurred. ${error.message}`;
  }
}

