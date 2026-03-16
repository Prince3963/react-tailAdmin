import React from "react";
import Button from "../ui/button/Button";

interface ConfirmModelprops {
    title: string;
    isOpen: boolean;
    message: string;
    type?: "warning" | "delete";
    onConfirm: () => void; 
    onCancel: () => void;
}

const ConfirmModel: React.FC<ConfirmModelprops> = ({
    isOpen,
    title,
    message,
    type = "warning",
    onConfirm,
    onCancel,
    
}) => {
    if (!isOpen) return null;

    const buttonColor =
        type === "delete"
            ? "bg-red-600 hover:bg-red-800"
            : type === "warning"
                ? "bg-red-600 hover:bg-red-800"
                : "bg-blue-600";

    return (
        <div className="fixed  inset-0 flex items-center backdrop-blur justify-center">
            <div className="bg-gray-800 dark:text-white/90 rounded-lg p-6 w-96">
                <h2 className="text-sm text-gray-500 dark:text-gray-400 sm:text-base">{title}</h2>

                <p className="text-gray-400 mb-6">{message}</p>

                <div className="flex justify-end gap-3">


                    <Button
                        onClick={onCancel}
                        className="px-4 py-2 border rounded"
                    >
                        Cancel
                    </Button>

                    <Button
                        onClick={onConfirm}
                        className={`px-4 py-2 text-white outline rounded ${buttonColor}`}
                    >
                        Confirm
                    </Button>

                </div>
            </div>
        </div>
    );
}

export default ConfirmModel;