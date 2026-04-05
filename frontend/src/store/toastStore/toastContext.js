import { createContext, useContext } from "react";

const ToastContext = createContext(null);

const useToastStore = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToastStore must be used within ToastProvider");
  return ctx;
};

export { ToastContext, useToastStore };
