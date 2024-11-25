import { FormEvent } from "react";
import { useNavigate } from "react-router-dom";

interface State {
    title: string;
    listingType: string;
    price: number;
    description: string;
    location: string;
    tags: string[];
    condition: string;
    category: string;
    error?: string;
}

interface InputFieldProps {
    fields: { name: string; type: string }[];
    state: State;
    handleInputChange: (field: string, value: string) => void;
    submitForm: (e: FormEvent<HTMLFormElement>) => void;
    children?: React.ReactNode;
}

const InputField: React.FC<InputFieldProps> = ({ fields, state, handleInputChange, submitForm, children }) => {
    const navigate = useNavigate();
    return (
        <>
            <form
                onSubmit={submitForm}
                className="flex flex-col w-full max-w-md p-6 space-y-5 items-center bg-main-bg rounded">
                {fields.map((field) => (
                    <input
                        className="p-0.5 rounded w-full"
                        key={field.name}
                        type={field.type}
                        placeholder={state[field.name as keyof State]?.toString() || ""}
                        value={state[field.name as keyof State]?.toString() || ""}
                        onChange={(e) => handleInputChange(field.name, e.target.value)}
                    />
                ))}
                    
                {children}

                <textarea
                    className="w-full"
                    placeholder="Description"
                    value={state.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                />
                <div className="w-1/2 flex items-center justify-between gap-3">

                    <button
                        type="submit"
                        className="w-1/2 rounded bg-light-green">
                        submit
                    </button>
                    <button
                        className="w-1/2 rounded bg-gray-300"
                        onClick={() => navigate(-1)}>
                        cancel
                    </button>
                </div>

            </form>
        </>
    );
};
export default InputField;
