import { useState } from 'react';

export default function ErrorTrigger() {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    throw new Error('Test error');
  }

  return (
    <button type="button" onClick={() => setHasError(true)}>
      Trigger error
    </button>
  );
}
