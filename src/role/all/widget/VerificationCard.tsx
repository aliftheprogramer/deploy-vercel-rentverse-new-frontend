import React from 'react';

type Props = {
  title: string;
  description?: string;
  previewLabel?: string;
  hint?: string;
  Icon?: React.ElementType;
  buttonLabel?: string;
  onCapture?: () => void;
  ariaLabel?: string;
};

const VerificationCard: React.FC<Props> = ({
  title,
  description,
  previewLabel = '[Preview]',
  hint,
  Icon,
  buttonLabel = 'Capture',
  onCapture,
  ariaLabel,
}) => {
  return (
    <div className="bg-white rounded-lg shadow p-6 text-center">
      <h2 className="text-xl font-bold text-gray-900 mb-2">{title}</h2>
      {description && <p className="text-sm text-gray-600 mb-6">{description}</p>}

      <div className="w-full rounded-2xl border border-gray-200 bg-gray-50 h-56 flex flex-col items-center justify-center mb-6">
        {Icon ? <Icon className="text-gray-400" size={48} /> : null}
        <div className="mt-2 text-center text-gray-400">
          <div className="mb-1">{previewLabel}</div>
          {hint && <div className="text-xs">{hint}</div>}
        </div>
      </div>

      <div className="flex justify-center">
        <button
          aria-label={ariaLabel ?? buttonLabel}
          onClick={onCapture}
          className="px-8 py-3 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 text-white font-semibold shadow-md"
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  );
};

export default VerificationCard;
