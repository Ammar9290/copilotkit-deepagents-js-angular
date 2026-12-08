import { h } from "vue";
import type { GenerativeUIComponentProps } from "@copilotkit/vue/v2/generative-ui";

function ProductCard(props: GenerativeUIComponentProps<typeof shopUI, "ProductCard">) {
  props.price; // number
  props.color; // type error: not a prop of ProductCard
  return h("article", props.name);
}
