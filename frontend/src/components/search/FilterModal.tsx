import React, { useEffect, useRef } from "react";

interface ModalProps {
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const FilterModal = ({ isOpen, setIsOpen }: ModalProps) => {
    const modalRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = modalRef.current;

        if (dialog) {
            if (isOpen) {
                dialog.showModal();
            } else {
                dialog.close();
            }
        }
    }, [isOpen]);

    return (
        <dialog ref={modalRef} className="container max-w-screen-md rounded-xl p-5 backdrop:bg-black/50">
            <h1 className="inline-block text-2xl">Search filters</h1>
            <button onClick={() => setIsOpen(false)} className="float-right bg-gray-300 rounded-full aspect-square w-8 hover:bg-gray-200">X</button>

            <div>

            </div>
        </dialog>
    )
}

export default FilterModal;
