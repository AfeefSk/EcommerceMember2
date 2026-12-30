import { useCallback, useEffect, useState } from 'react';

// Runs load(signal) on mount and whenever deps change.
// Results from an outdated request are ignored.
export function useAsync(load, deps) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading', data: null, error: null });
    load(controller.signal).then(
      (data) => !controller.signal.aborted && setState({ status: 'success', data, error: null }),
      (error) => !controller.signal.aborted && setState({ status: 'error', data: null, error })
    );
    return () => controller.abort();
  }, [...deps, attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, reload };
}
