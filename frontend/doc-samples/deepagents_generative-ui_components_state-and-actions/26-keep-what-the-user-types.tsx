import { TextInput } from "react-native";
import type { GenerativeUIComponentProps } from "@copilotkit/react-native/generative-ui";

function CheckoutForm({ email, setEmail }: GenerativeUIComponentProps<typeof shopUI, "CheckoutForm">) {
  return <TextInput value={email ?? ""} onChangeText={setEmail} keyboardType="email-address" />;
}
