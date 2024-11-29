import React from "react";

interface LoginFormFieldProps {
    label: string;
    placeholder: string;
    type: string;
    value: string;
    setValue: (value: string) => void;
}

const LoginFormField: React.FC<LoginFormFieldProps> = ({ label, placeholder, type, value, setValue }) => {
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setValue(event.target.value);
    }

    return (
        <div className="bold mb-8 flex flex-col">
            <label className="text-black">{label}</label>
            <input
                className="w-full h-[2rem] rounded-lg items-center px-2"
                type={type}
                value={value}
                onChange={(e) => handleChange(e)}
                placeholder={placeholder}
                required
            />
        </div>
    )
}

export default LoginFormField;
