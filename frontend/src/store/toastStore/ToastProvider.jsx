import { useMemo, useState } from "react";
import { ToastContext } from "./ToastContext";

let toastIdCounter = 1;

const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const pushToast = ({ type = "info", message }) => {
    const id = toastIdCounter++;
    setToasts((prev) => [...prev, { id, type, message }]);

    setTimeout(() => {
      removeToast(id);
    }, 3000);
  };

  const value = useMemo(
    () => ({
      showSuccess: (message) => pushToast({ type: "success", message }),
      showError: (message) => pushToast({ type: "error", message }),
      showInfo: (message) => pushToast({ type: "info", message }),
    }),
    [],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      {/* Toast UI */}
      <div className="fixed top-5 right-5 z-50 grid gap-3 w-[320px]">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`rounded-lg border px-4 py-3 shadow-card text-sm ${
              toast.type === "success"
                ? "bg-green-50 border-green-200 text-green-800"
                : toast.type === "error"
                  ? "bg-red-50 border-red-200 text-red-800"
                  : "bg-white border-gray-200 text-gray-800"
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export { ToastProvider };
