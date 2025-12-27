// src/components/Modal.tsx
import React from 'react';
import { Input } from './ui/input'; // Assuming you already have an Input component
import { hydrateUser } from '../store/userSlice';
import { useAppDispatch } from '../store/hooks';
import { updateUserName as updateUserNameInFile } from '../file/userFile';
import { useUser } from '../user/UserContext';

type ModalProps = {
    isOpen: boolean;
    // currentName: string;
    onCancel: () => void;
};

const Modal: React.FC<ModalProps> = ({ isOpen, onCancel }) => {
    const { userName, setUserName } = useUser();
    const [newName, setNewName] = React.useState(userName || '');
    const [message, setMessage] = React.useState('');

    const dispatch = useAppDispatch();



    const handleSave = async () => {
        const containSpecialChars = /[!@#$%^&*(),.?":{}|<>]/g.test(newName);
        if (containSpecialChars) {
            setMessage('User name cannot contain special characters.');
            return;
        }
        setMessage('');
      
        dispatch(hydrateUser({ userName: newName }));
        // console.log(`Dispatched hydrateUser with "${newName}"`);
        await updateUserNameInFile(userName, newName);
        // console.log(`User name updated from "${userName}" to "${newName}" in users.json`);
        onCancel();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg shadow-lg w-80">
                <h3 className="text-lg font-semibold">Edit User Name</h3>
                <Input
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full mb-4"
                />
                {message && <p className="text-red-500">{message}</p>}
                <div className="flex justify-between">
                    <button
                        onClick={() => handleSave()}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-md py-2 disabled:opacity-60"
                    >
                        Save
                    </button>
                    <button
                        onClick={onCancel}
                        className="px-4 py-2 bg-gray-200 text-black rounded-md"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Modal;
