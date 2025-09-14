import React from "react";

export default function Loader() {
  return (
    <div className="tm-loader-wrap" aria-live="polite">
      <div className="tm-spinner" role="status" aria-label="Loading"></div>
    </div>
  );
}
