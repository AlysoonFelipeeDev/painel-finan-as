import * as Dialog from '@radix-ui/react-dialog'
import TransactionForm from '../components/TransactionForm'
import styled from 'styled-components'

type TransactionModalProps = {
    isOpen: boolean
    onCloseModal: () => void
}

export default function TransactionModal({isOpen, onCloseModal} : TransactionModalProps){
    return (
        <Dialog.Root open={isOpen} onOpenChange={onCloseModal}>
            <Dialog.Portal>
                <StyledOverlay/>
                <StyledContent>
                    <CloseModal onClick={onCloseModal}>X</CloseModal>
                    <TransactionForm onCloseModal={onCloseModal}/>
                </StyledContent>
            </Dialog.Portal>
        </Dialog.Root>
    )
}

const StyledContent = styled(Dialog.Content)`
    background-color:#ffff;
    border-radius: 6px;
    padding: 20px;
    position: fixed;
    top: 20%;
    left: 30%;
    width: 50%;
    max-height: 85vh;
`

const StyledOverlay = styled(Dialog.Overlay)`
    background: rgba(0, 0, 0, 0.5); 
    position: fixed;
    inset: 0;
`

const CloseModal = styled.button`
    display: flex;
    position: absolute;
    top: 10px;
    right: 10px;
    cursor: pointer;
    background-color: red;
    border: none;
    border-radius: 5px;
    color: #ffff;
    padding: 5px 8px;
`