import { type ReactNode, useCallback } from "react";
import { useModalContext } from "@/contexts";

interface IOpenModalProps {
  title: string;
  description?: string;
  content?: ReactNode;
  usePromise?: boolean;
}

const useModal = () => {
  const { openModal: contextOpenModal, closeModal } = useModalContext();

  const openModal = useCallback(
    <T = any>(props: IOpenModalProps): Promise<T | null> | void => {
      if (!props.usePromise) return contextOpenModal(props);

      return contextOpenModal<T>(props);
    },
    [contextOpenModal]
  );

  return {
    openModal,
    closeModal,
  };
};

export default useModal;
