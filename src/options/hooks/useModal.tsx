import { useState } from 'react';
import { HStack, VStack } from '../components/stacks';

import {
  overlayStyle, modalContentStyle,
  dangerButtonStyle,
  primaryButtonStyle,
  cancelButtonStyle
} from './useModal.css';

export const useModal = (content: React.ReactElement, options?: { onConfirm?: () => void, onCancel?: () => void, danger?: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const handleConfirm = () => {
    if (options?.onConfirm) options?.onConfirm();
    closeModal();
  };

  const Modal = () => (
    isOpen ? (
      <div className={overlayStyle}
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          closeModal()
        }}
      >
        <VStack gap={1} className={modalContentStyle}>
          <div>
            {content}
          </div>
          <HStack gap={2}>
            {
              <button
                className={options?.danger ? dangerButtonStyle : primaryButtonStyle}
                onClick={handleConfirm}>
                Yes
              </button>
            }
            <button
              className={cancelButtonStyle}
              onClick={() => {
                if (options?.onCancel) options?.onCancel()
                closeModal()
              }}>No</button>
          </HStack>
        </VStack>
      </div>
    ) : null
  );

  return { Modal, openModal, closeModal };
};
