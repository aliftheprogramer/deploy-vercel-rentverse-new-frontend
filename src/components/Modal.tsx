import React from 'react';

type ModalProps = {
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
};

const Modal: React.FC<ModalProps> = ({ children, onClose, className = '' }) => {
  React.useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => onClose?.()}
        aria-hidden
      />

      <div className={`relative z-10 w-full max-w-4xl p-6 ${className}`}>
        {children}
      </div>
    </div>
  );
};

export default Modal;
