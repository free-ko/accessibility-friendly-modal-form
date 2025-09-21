import { useEffect } from "react";

interface IUseEscapeKeyProps {
  isActive: boolean;
  onEscape: () => void;
}

const useEscapeKey = ({ isActive, onEscape }: IUseEscapeKeyProps) => {
  useEffect(() => {
    if (!isActive) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onEscape();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isActive, onEscape]);
};

export default useEscapeKey;
