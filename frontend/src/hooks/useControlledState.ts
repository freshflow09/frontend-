import { useCallback, useState } from "react";

export type UseControlledStateParams<T> = {
  value?: T;
  defaultValue: T;
  onChange?: (value: T) => void;
};

export function useControlledState<T>({
  value,
  defaultValue,
  onChange,
}: UseControlledStateParams<T>) {
  const [internalState, setInternalState] =
    useState<T>(defaultValue);

  const isControlled = value !== undefined;

  const state = isControlled ? value : internalState;

  const setState = useCallback(
    (newValue: T) => {
      if (!isControlled) {
        setInternalState(newValue);
      }
      onChange?.(newValue);
    },
    [isControlled, onChange],
  );

  return [state, setState] as const;
}