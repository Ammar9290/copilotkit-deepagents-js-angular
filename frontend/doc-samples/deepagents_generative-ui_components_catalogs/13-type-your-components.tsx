import type { GenerativeUIComponentProps } from "@copilotkit/react-native/generative-ui";

function ProductCard(props: GenerativeUIComponentProps<typeof shopUI, "ProductCard">) {
  props.price; // number
  props.color; // type error: not a prop of ProductCard
}
