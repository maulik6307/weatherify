
export const Input = ({
    label,
    value,
    onChange,
    type = "text",
    placeholder,
    error,
    darkMode
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    type?: string;
    placeholder?: string;
    error?: string;
    darkMode: boolean;
}) => {
    return (
        <div className="space-y-2 font-sans">
            <label className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                {label}
            </label>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className={`w-full px-3 py-2 border rounded-md shadow-sm transition-colors ${error
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                    : darkMode
                        ? 'border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500'
                        : 'border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500'
                    } focus:ring-1 focus:outline-none`}
            />
            {error && (
                <p className="text-sm text-red-500">{error}</p>
            )}
        </div>
    );
};