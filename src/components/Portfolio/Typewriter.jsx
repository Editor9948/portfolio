import { useEffect, useState } from "react";

const Typewriter = ({
  words,
  typingSpeed = 90,
  deletingSpeed = 45,
  pauseTime = 1400,
  className,
}) => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) {
      return undefined;
    }

    const current = words[index % words.length];

    if (!deleting && text === current) {
      const timeout = setTimeout(() => setDeleting(true), pauseTime);
      return () => clearTimeout(timeout);
    }

    if (deleting && text === "") {
      setDeleting(false);
      setIndex((value) => (value + 1) % words.length);
      return undefined;
    }

    const timeout = setTimeout(() => {
      setText((prev) =>
        deleting
          ? current.substring(0, prev.length - 1)
          : current.substring(0, prev.length + 1)
      );
    }, deleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={className} aria-live="polite">
      <span className="text-gradient">{text}</span>
      <span className="inline-block w-[3px] h-[0.9em] align-[-0.1em] ml-1 bg-primary animate-pulse" />
    </span>
  );
};

export default Typewriter;
