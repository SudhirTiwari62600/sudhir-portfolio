import React from "react";

export default function LoadingSpinner({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3 text-text-secondary">
      <div className="h-8 w-8 rounded-full border-2 border-bg-border border-t-accent-purple animate-spin" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
