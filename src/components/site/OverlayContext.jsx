import { createContext, useContext, useMemo, useState } from "react";

const OverlayContext = createContext({ lightboxOpen: false, setLightboxOpen: () => {} });

export function OverlayProvider({ children }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const value = useMemo(() => ({ lightboxOpen, setLightboxOpen }), [lightboxOpen]);
  return <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>;
}

export function useOverlay() {
  return useContext(OverlayContext);
}