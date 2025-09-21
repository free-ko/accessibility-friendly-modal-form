import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
  useCallback,
  useRef,
} from "react";

interface IModalProps {
  title: string;
  description?: string;
  content?: ReactNode;
}

interface IModalContextType {
  isOpen: boolean;
  modalProps: IModalProps | null;
  openModal: <T = any>(props: IModalProps) => Promise<T | null>;
  closeModal: (result?: any) => void;
}

const ModalContext = createContext<IModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [modalProps, setModalProps] = useState<IModalProps | null>(null);

  // ✨ Promise resolve 함수를 저장할 ref
  const promiseResolverRef = useRef<((value: any) => void) | null>(null);

  const openModal = useCallback(
    <T = any,>(props: IModalProps): Promise<T | null> => {
      return new Promise((resolve) => {
        promiseResolverRef.current = resolve;

        setModalProps(props);
        setIsOpen(true);
      });
    },
    []
  );

  const closeModal = useCallback((result?: any) => {
    setIsOpen(false);

    if (promiseResolverRef.current) {
      promiseResolverRef.current(result ?? null);
      promiseResolverRef.current = null;
    }

    // 왜 setTimeout을 사용하는지?
    setTimeout(() => {
      setModalProps(null);
    }, 200);
  }, []);

  return (
    <ModalContext.Provider
      value={{ isOpen, modalProps, openModal, closeModal }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModalContext = () => {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModalContext must be used within a ModalProvider");
  }
  return context;
};
