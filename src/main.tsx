import "modern-normalize";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import ModalFormPage from "./ModalFormPage";
import { Modal } from "./components";
import { ModalProvider } from "./contexts";

import "./global.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ModalProvider>
      <Modal />
      <ModalFormPage />
    </ModalProvider>
  </StrictMode>
);
