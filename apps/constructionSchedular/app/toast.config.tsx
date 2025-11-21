import { CheckCircle2, XCircle, Loader2, AlertTriangle } from "lucide-react";

export const toastConfig = {
  position: "top-right" as const,
  reverseOrder: false,
  toastOptions: {
    duration: 4000,
    style: {
      background: "#fff",
      color: "#1f2937",
      padding: "20px 24px",
      borderRadius: "12px",
      border: "none",
      boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
      fontSize: "16px",
      fontWeight: "500",
      minHeight: "60px",
      //width: "320px", // constant width
    },
    success: {
      icon: <CheckCircle2 size={26} className="text-green-600" />,
      style: {
        background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
        color: "#166534",
        borderLeft: "3px solid #22c55e",
      },
    },
    error: {
      icon: <XCircle size={26} className="text-red-600" />,
      style: {
        background: "linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)",
        color: "#991b1b",
        borderLeft: "3px solid #ef4444",
      },
    },
    loading: {
      icon: <Loader2 size={26} className="text-blue-600 animate-spin" />,
      style: {
        background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)",
        color: "#0369a1",
        borderLeft: "3px solid #0ea5e9",
      },
    },
    warning: {
      icon: <AlertTriangle size={26} className="text-yellow-600" />,
      style: {
        background: "linear-gradient(135deg, #f5f0e1 0%, #e7decf 100%)",
        color: "#5c4630",
        borderLeft: "3px solid #a67c52",
      },
    },
  },
};
