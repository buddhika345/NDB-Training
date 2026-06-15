import { ClientSecretCredential } from "@azure/identity";

export async function askAgent(prompt: string) {
  try {
    const credential = new ClientSecretCredential(
      process.env.AZURE_TENANT_ID!,
      process.env.AZURE_CLIENT_ID!,
      process.env.AZURE_CLIENT_SECRET!
    );

    const token = await credential.getToken("https://ai.azure.com/.default");

    console.log("Azure token acquired");

    const response = await fetch(process.env.AZURE_FOUNDRY_ENDPOINT!, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token?.token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: [
          {
            role: "user",
            content: prompt,
          },
        ],
        agent_reference: {
          name: "NDB-agent",
          version: "25",
          type: "agent_reference",
        },
      }),
    });

    const data = await response.json();

    console.log("Azure Response:");
    console.log(JSON.stringify(data, null, 2));

   const text =
  data?.output?.[0]?.content?.[0]?.text ||
  "No response";

return {
  answer: text,
};
  } catch (error) {
    console.error("AI ERROR:", error);

    return {
      answer: "Failed to connect to Azure Foundry",
    };
  }
}