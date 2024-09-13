import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
} from '@chakra-ui/react';
import StyledButton from '../common/Button';

interface ModalProps {
  onClose: () => void;
  isOpen: boolean;
  title: string;
  children: React.ReactNode;
}

const StyledModal: React.FC<ModalProps> = ({
  children,
  onClose,
  isOpen,
  title,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{title}</ModalHeader>
        <ModalCloseButton />
        <ModalBody>{children}</ModalBody>

        <ModalFooter>
          <StyledButton
            onClick={onClose}
            text="Close"
            variant="transparent"
            type="button"
          />
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default StyledModal;
