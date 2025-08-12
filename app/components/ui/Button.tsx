export const Button = ({
    children,
    onClick,
    variant = "primary",
    disabled = false,
    darkMode
}: {
    children: React.ReactNode;
    onClick: () => void;
    variant?: "primary" | "secondary";
    disabled?: boolean;
    darkMode: boolean;
}) => {
    const baseClasses = "px-4 py-2 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-sans placeholder:font-sans cursor-pointer";

    const variantClasses = variant === "primary"
        ? `${darkMode ? 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500' : 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500'}`
        : `${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600' : 'bg-gray-200 hover:bg-gray-300 text-gray-900 border border-gray-300'}`;

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseClasses} ${variantClasses}`}
        >
            {children}
        </button>
    );
};
