import { useEffect, useState } from "react";

export function useTypewriter(words, options = {}) {
  const { typingSpeed = 100, deletingSpeed = 50, pause = 1800 } = options;
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) {
      return undefined;
    }

    const currentWord = words[wordIndex % words.length];
    const speed = isDeleting ? deletingSpeed : typingSpeed;

    const timeoutId = window.setTimeout(() => {
      if (!isDeleting) {
        if (text.length < currentWord.length) {
          setText(currentWord.slice(0, text.length + 1));
          return;
        }

        setIsDeleting(true);
        return;
      }

      if (text.length > 0) {
        setText(currentWord.slice(0, text.length - 1));
        return;
      }

      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    }, !isDeleting && text.length === currentWord.length ? pause : speed);

    return () => window.clearTimeout(timeoutId);
  }, [deletingSpeed, isDeleting, pause, text, typingSpeed, wordIndex, words]);

  return text;
}
