import { useState, useEffect } from "react";

function readFromStorage(key, initial) {
  try {
    const text = localStorage.getItem(key);
    if (text === null) {
      return initial;
    } else {
      return JSON.parse(text);
    }
  } catch {
    return initial;
  }
}

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => readFromStorage(key, initial));
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

export default useLocalStorage;
