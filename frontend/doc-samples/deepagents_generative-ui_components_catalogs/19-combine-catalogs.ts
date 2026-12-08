import { createGenerativeUI } from "@copilotkit/react-native/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [shopUI, cartUI],
  components: { Hero: { component: Hero, props: z.object({ title: z.string() }) } },
});
