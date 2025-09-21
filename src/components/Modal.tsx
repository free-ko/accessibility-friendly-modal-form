import React, { useRef } from "react";
import { createPortal } from "react-dom";

import { useModalContext } from "@/contexts";
import { useScrollLock, useEscapeKey, useFocus } from "@/hooks";

const Modal = () => {
  const modalRef = useRef<HTMLDivElement>(null);
  const { isOpen, modalProps, closeModal } = useModalContext();

  useFocus({ isActive: isOpen, containerRef: modalRef });
  useScrollLock(isOpen);
  useEscapeKey({ isActive: isOpen, onEscape: closeModal });
  useFocus({ isActive: isOpen, containerRef: modalRef });

  if (!isOpen || !modalProps) return null;

  const modalContent = (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-200 ${
        isOpen ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* 배경 딤 처리 */}
      <div
        className="absolute inset-0 bg-black opacity-50 transition-opacity"
        onClick={closeModal}
        aria-hidden="true"
      />

      {/* 모달 컨테이너 */}
      <div
        ref={modalRef}
        role="dialog"
        tabIndex={-1}
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby={
          modalProps.description ? "modal-description" : undefined
        }
        className={`relative bg-white rounded-lg shadow-xl max-w-lg w-full mx-4 max-h-[90vh] flex flex-col transform transition-all duration-200 ${
          isOpen ? "scale-100" : "scale-95"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 헤더 */}
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 id="modal-title" className="text-xl font-semibold text-gray-900">
            {modalProps.title}
          </h2>
          {modalProps.description && (
            <p id="modal-description" className="mt-1 text-sm text-gray-600">
              {modalProps.description}
            </p>
          )}
        </div>

        {/* 컨텐츠 - 스크롤 가능 영역 */}
        {modalProps.content && (
          <div className="px-6 py-4 overflow-y-auto flex-1">
            {modalProps.content}
          </div>
        )}

        {/* 닫기 버튼 */}
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          aria-label="모달 닫기"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );

  // Portal을 사용하여 body에 직접 렌더링
  return createPortal(modalContent, document.body);
};

export default Modal;
