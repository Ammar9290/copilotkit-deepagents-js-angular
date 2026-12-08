// title="src/HomeSurfaces.tsx"
import { View } from "react-native";
import { useAgent } from "@copilotkit/react-native/headless";
import { GenerativeUIActivity } from "@copilotkit/react-native/generative-ui";
import { isChatSurface } from "./agentTurns";

export function HomeSurfaces() {
  const { agent } = useAgent({ agentId: "home" });
  // Every surface that renders here: aimed at the chat, and not deleted. Not only
  // the latest activity message, which can be a deleted surface or one aimed at a
  // page target, and render nothing.
  const surfaces = agent.messages.filter(isChatSurface);
  return (
    <View>
      {surfaces.map((message) => (
        <GenerativeUIActivity key={message.id} message={message} agent={agent} />
      ))}
    </View>
  );
}
