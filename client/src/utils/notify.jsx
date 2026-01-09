import toast from "react-hot-toast";

/* 🔔 UNIVERSAL NOTIFICATIONS (LIGHT + DARK SAFE) */
export const notify = {
  success: (msg) =>
    toast.success(msg, {
      className:
        "bg-white dark:bg-slate-900 text-black dark:text-white shadow-lg border dark:border-white/10",
    }),

  error: (msg) =>
    toast.error(msg, {
      className:
        "bg-white dark:bg-slate-900 text-black dark:text-white shadow-lg border dark:border-white/10",
    }),

  info: (msg) =>
    toast(msg, {
      className:
        "bg-white dark:bg-slate-900 text-black dark:text-white shadow-lg border dark:border-white/10",
    }),

  loading: (msg) =>
    toast.loading(msg, {
      className:
        "bg-white dark:bg-slate-900 text-black dark:text-white shadow-lg border dark:border-white/10",
    }),

  dismiss: () => toast.dismiss(),
};

/* ❓ UNIVERSAL CONFIRM (DARK MODE READY) */
export const confirmAction = (message = "Are you sure?") => {
  return new Promise((resolve) => {
    toast(
      (t) => (
        <div className="flex flex-col gap-4 text-black dark:text-white">
          <p className="text-sm">{message}</p>

          <div className="flex justify-end gap-3">
            <button
              onClick={() => {
                toast.dismiss(t.id);
                resolve(false);
              }}
              className="px-4 py-1.5 rounded border border-gray-300 dark:border-white/20 hover:bg-gray-100 dark:hover:bg-white/10 transition"
            >
              Cancel
            </button>

            <button
              onClick={() => {
                toast.dismiss(t.id);
                resolve(true);
              }}
              className="px-4 py-1.5 rounded bg-red-600 hover:bg-red-700 text-white transition"
            >
              Yes
            </button>
          </div>
        </div>
      ),
      {
        duration: Infinity,
        className:
          "bg-white dark:bg-slate-900 shadow-xl rounded-xl border dark:border-white/10",
      }
    );
  });
};
