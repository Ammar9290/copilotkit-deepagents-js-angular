import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import type { GenerativeUIComponentProps } from "@copilotkit/react-native/generative-ui";

function ProductCard({ productId, name, onAddToCart }: GenerativeUIComponentProps<typeof shopUI, "ProductCard">) {
  const [error, setError] = useState<string>();
  return (
    <View>
      <Text>{name}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={async () => {
          const result = await onAddToCart?.({ productId });
          if (result) setError(result.ok ? undefined : result.error.message);
        }}
      >
        <Text>Add to cart</Text>
      </Pressable>
      {error ? <Text accessibilityRole="alert">{error}</Text> : null}
    </View>
  );
}
