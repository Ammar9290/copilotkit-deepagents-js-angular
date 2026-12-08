<CopilotKitProvider runtimeUrl={runtimeUrl}>
  <GenerativeUIProvider
    ui={shopUI}
    errorBoundary={{
      onError: (info) => console.warn(info.kind, info.surfaceId, info.error.message),
      fallback: ({ retry }) => (
        <Pressable onPress={retry}>
          <Text>Try again</Text>
        </Pressable>
      ),
    }}
  >
