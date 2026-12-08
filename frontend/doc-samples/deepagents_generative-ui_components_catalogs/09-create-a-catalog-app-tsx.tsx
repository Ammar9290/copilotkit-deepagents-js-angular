// title="App.tsx"
import { Platform } from "react-native";
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { GenerativeUIProvider } from "@copilotkit/react-native/generative-ui";
import { shopUI } from "./src/shopUI";
import { ShopScreen } from "./src/ShopScreen";

// The Android emulator reaches your machine at 10.0.2.2, not localhost.
const runtimeUrl =
  Platform.OS === "android"
    ? "http://10.0.2.2:8200/api/copilotkit"
    : "http://localhost:8200/api/copilotkit";

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <GenerativeUIProvider ui={shopUI}>
        <ShopScreen />
      </GenerativeUIProvider>
    </CopilotKitProvider>
  );
}
