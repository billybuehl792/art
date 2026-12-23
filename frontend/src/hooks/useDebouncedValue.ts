import { useEffect, useState } from "react";

const useDebouncedValue = <T>(value: T, debounce = 300): T => {
  /** Values */

  const [debouncedValue, setDebouncedValue] = useState(value);

  /** Effects  */

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedValue(value), debounce);
    return () => clearTimeout(timeout);
  }, [value, debounce]);

  return debouncedValue;
};

export default useDebouncedValue;
