const scrollRef = useRef<ScrollView>(null);
const notesY = useRef<number | undefined>(undefined);
// Until this time, a new position of the target scrolls to it again.
const followUntil = useRef(0);

const scrollToNotes = () => {
  followUntil.current = Date.now() + 1000;
  // Undefined before the first layout: onLayout scrolls then.
  if (notesY.current !== undefined) {
    scrollRef.current?.scrollTo({ y: notesY.current, animated: true });
  }
};

<ScrollView ref={scrollRef}>
  {/* ... */}
  {/* A direct child of the ScrollView, so its layout y is its offset in the content. */}
  <View
    onLayout={(event) => {
      const { y } = event.nativeEvent.layout;
      if (y === notesY.current) return; // same position: nothing to correct
      notesY.current = y;
      if (Date.now() < followUntil.current) {
        scrollRef.current?.scrollTo({ y, animated: true });
      }
    }}
  >
    <GenerativeUISurface id="sidebar-notes" onGenerationStart={scrollToNotes} />
  </View>
</ScrollView>;
