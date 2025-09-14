import { createContext, useContext, useState } from "react";

const UIContext = createContext();

export function UIProvider({ children }) {
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  const openTaskModal = () => setIsTaskModalOpen(true);
  const closeTaskModal = () => setIsTaskModalOpen(false);

  return (
    <UIContext.Provider value={{ isTaskModalOpen, openTaskModal, closeTaskModal }}>
      {children}
    </UIContext.Provider>
  );
}


export function useUI() {
  return useContext(UIContext);
}
