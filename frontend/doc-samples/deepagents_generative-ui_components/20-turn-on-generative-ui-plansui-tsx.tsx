// title="src/plansUI.tsx"
import { StyleSheet, Text, View } from "react-native";
import { z } from "zod";
import {
  createGenerativeUI,
  type GenerativeUIComponentProps,
} from "@copilotkit/react-native/generative-ui";

function PlanList({ title, children }: GenerativeUIComponentProps<typeof plansUI, "PlanList">) {
  return (
    <View style={styles.list}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {children}
    </View>
  );
}

function PlanCard({ name, price, features }: GenerativeUIComponentProps<typeof plansUI, "PlanCard">) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text>${price} / month</Text>
      {features.map((feature, index) => (
        <Text key={`${index}-${feature}`} style={styles.feature}>
          • {feature}
        </Text>
      ))}
    </View>
  );
}

export const plansUI = createGenerativeUI({
  id: "acme/plans@1",
  components: {
    PlanList: {
      component: PlanList,
      description: "A vertical list of plans. Put the ids of PlanCard components in children.",
      props: z.object({ title: z.string().optional() }),
      slots: { children: "multiple" },
    },
    PlanCard: {
      component: PlanCard,
      description: "One pricing plan: its name, its monthly price in dollars, and its main features.",
      props: z.object({ name: z.string(), price: z.number(), features: z.array(z.string()) }),
    },
  },
});

const styles = StyleSheet.create({
  // Margins rather than `gap`, which needs React Native 0.71.
  list: { marginVertical: 8 },
  title: { fontSize: 17, fontWeight: "600" },
  card: { marginTop: 8, padding: 12, borderRadius: 12, backgroundColor: "#f4f4f5" },
  name: { fontWeight: "700" },
  feature: { color: "#52525b" },
});
