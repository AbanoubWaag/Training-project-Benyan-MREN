import { createContext, useContext, useState } from "react";

const DraftContext = createContext();

export function DraftProvider({ children }) {
  const [drafts, setDrafts] = useState({ users: false, projects: false, developers: false });
  const [typingEmail, setTypingEmail] = useState({ users: false, projects: false, developers: false });

  function setDraft(section, value) {
    setDrafts((prev) => ({ ...prev, [section]: value }));
  }

  function setTyping(section, value) {
    setTypingEmail((prev) => ({ ...prev, [section]: value }));
  }

  return (
    <DraftContext.Provider value={{ drafts, typingEmail, setDraft, setTyping }}>
      {children}
    </DraftContext.Provider>
  );
}

export function useDraft() {
  return useContext(DraftContext);
}
