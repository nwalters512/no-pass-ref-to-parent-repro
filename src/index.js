import React, { useEffect, useRef } from "react";

// This is from TanStack Virtualizer in the real codebase.
function useVirtualizer({ getScrollElement }) {
  return {
    measure: () => {
      console.log("Measuring columns...", getScrollElement());
    },
  };
}

export function MyComponent() {
  const scrollContainerRef = useRef(null);

  const columnVirtualizer = useVirtualizer({
    getScrollElement: () => scrollContainerRef.current,
  });

  useEffect(() => {
    columnVirtualizer.measure();
  }, [columnVirtualizer]);

  return <div ref={scrollContainerRef}>Hello, world!</div>;
}
