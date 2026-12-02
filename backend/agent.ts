import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";
import { tool } from "langchain";
import { z } from "zod";
// ADDED: ChatOpenAI so the model can use the Responses API (see model below)
import { ChatOpenAI } from "@langchain/openai";

const getWeather = tool(
    async ({ location }) => `The weather in ${location} is sunny.`,
    {
        name: "get_weather",
        description: "Get the weather for a given location.",
        schema: z.object({ location: z.string().describe("The location to get the weather for") }),
    }
);

export const agent = createDeepAgent({
    // CHANGED: model gpt-6-luna (user's instruction; doc: openai:gpt-4o). On /v1/chat/completions
    // gpt-6-luna rejects function tools sent with reasoning_effort (400), so it runs on the Responses API.
    model: new ChatOpenAI({ model: "gpt-6-luna", useResponsesApi: true }),
    tools: [getWeather],
    middleware: [copilotkitMiddleware],
    systemPrompt: "You are a helpful research assistant.",
});