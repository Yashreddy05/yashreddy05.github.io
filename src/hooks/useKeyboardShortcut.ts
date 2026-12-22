import { useEffect } from 'react';

interface ShortcutOptions {
  key: string;
  ctrlOrMeta?: boolean;
  onTrigger: () => void;
}

export function useKeyboardShortcut({ key, ctrlOrMeta = false, onTrigger }: ShortcutOptions) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (ctrlOrMeta) {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === key.toLowerCase()) {
          event.preventDefault();
          onTrigger();
        }
        return;
      }

      if (!isTyping && event.key === key && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        onTrigger();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [key, ctrlOrMeta, onTrigger]);
}
