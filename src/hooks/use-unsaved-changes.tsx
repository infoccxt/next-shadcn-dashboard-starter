'use client';

import * as React from 'react';

export type ChangeType = 'create' | 'update' | 'delete';

export interface UnsavedChange {
  id: string;
  page: string;
  entity: string;
  route?: string;
  type: ChangeType;
  fields?: string[];
  timestamp: number;
  oldValue?: any;
  newValue?: any;
}

interface UnsavedChangesContextValue {
  unsavedChanges: UnsavedChange[];
  addUnsavedChange: (change: UnsavedChange) => void;
  removeUnsavedChange: (id: string) => void;
  revertUnsavedChange: (id: string) => any | null;
  clearAllUnsavedChanges: () => void;
  hasUnsavedChanges: boolean;
  getChangesByType: () => Record<string, UnsavedChange[]>;
}

const UnsavedChangesContext = React.createContext<
  UnsavedChangesContextValue | undefined
>(undefined);

export function UnsavedChangesProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [unsavedChanges, setUnsavedChanges] = React.useState<UnsavedChange[]>(
    []
  );

  const addUnsavedChange = React.useCallback((change: UnsavedChange) => {
    setUnsavedChanges((prev) => {
      const existing = prev.find((c) => c.id === change.id);
      if (existing) {
        return prev.map((c) => (c.id === change.id ? change : c));
      }
      return [...prev, change];
    });
  }, []);

  const removeUnsavedChange = React.useCallback((id: string) => {
    setUnsavedChanges((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const revertUnsavedChange = React.useCallback(
    (id: string) => {
      const change = unsavedChanges.find((c) => c.id === id);
      if (change && change.oldValue !== undefined) {
        removeUnsavedChange(id);
        return change.oldValue;
      }
      return null;
    },
    [unsavedChanges, removeUnsavedChange]
  );

  const clearAllUnsavedChanges = React.useCallback(() => {
    setUnsavedChanges([]);
  }, []);

  const getChangesByType = React.useCallback(() => {
    return unsavedChanges.reduce(
      (acc, change) => {
        if (!acc[change.page]) {
          acc[change.page] = [];
        }
        acc[change.page].push(change);
        return acc;
      },
      {} as Record<string, UnsavedChange[]>
    );
  }, [unsavedChanges]);

  const hasUnsavedChanges = unsavedChanges.length > 0;

  const value = React.useMemo(
    () => ({
      unsavedChanges,
      addUnsavedChange,
      removeUnsavedChange,
      revertUnsavedChange,
      clearAllUnsavedChanges,
      hasUnsavedChanges,
      getChangesByType
    }),
    [
      unsavedChanges,
      addUnsavedChange,
      removeUnsavedChange,
      revertUnsavedChange,
      clearAllUnsavedChanges,
      hasUnsavedChanges,
      getChangesByType
    ]
  );

  return (
    <UnsavedChangesContext.Provider value={value}>
      {children}
    </UnsavedChangesContext.Provider>
  );
}

export function useUnsavedChanges() {
  const context = React.useContext(UnsavedChangesContext);
  if (!context) {
    throw new Error(
      'useUnsavedChanges must be used within UnsavedChangesProvider'
    );
  }
  return context;
}
