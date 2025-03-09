import React, { useState } from "react";

import { HStack, VStack } from "../../shared/components/stacks";

import {
  overlayStyle,
  modalContentStyle,
  dangerButtonStyle,
  primaryButtonStyle,
  cancelButtonStyle,
} from "./useModal.css";

export const useModal = (
  content: React.ReactElement,
  options?: {
    onConfirm?: () => void;
    onCancel?: () => void;
    yesText?: string; // TODO: compose component としてリファクタリングする
    noText?: string;
    danger?: boolean;
    overlayStyle?: React.CSSProperties;
  }
) => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const handleConfirm = () => {
    if (options?.onConfirm) options?.onConfirm();
    closeModal();
  };

  const Modal = () =>
    isOpen ? (
      <div
        className={overlayStyle}
        style={options?.overlayStyle}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          closeModal();
        }}
      >
        <VStack
          gap={1}
          className={modalContentStyle}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <div>{content}</div>
          <HStack gap={2}>
            {
              <button
                className={options?.danger ? dangerButtonStyle : primaryButtonStyle}
                onClick={handleConfirm}
              >
                {options?.yesText ?? "Yes"}
              </button>
            }
            <button
              className={cancelButtonStyle}
              onClick={() => {
                if (options?.onCancel) options?.onCancel();
                closeModal();
              }}
            >
              {options?.noText ?? "No"}
            </button>
          </HStack>
        </VStack>
      </div>
    ) : null;

  return { Modal, openModal, closeModal };
};
