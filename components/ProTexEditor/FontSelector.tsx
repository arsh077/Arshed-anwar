import React from 'react';

// Common fonts available or popular
const FONTS = [
    "Default",
    "Roboto", "Open Sans", "Lato", "Montserrat", "Oswald",
    "Source Sans Pro", "Slabo 27px", "Raleway", "PT Sans",
    "Merriweather", "Noto Sans", "Nunito", "Concert One",
    "Prompt", "Work Sans", "Rubik", "Mukta", "Quicksand",
    "Karla", "Fira Sans", "Inconsolata", "Bitter", "Oxygen",
    "Dosis"
];

interface FontSelectorProps {
    value: string;
    onChange: (font: string) => void;
}

export const FontSelector: React.FC<FontSelectorProps> = ({ value, onChange }) => {
    return (
        <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Font:</label>
            <select
                className="block w-full max-w-xs rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 bg-white border"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            >
                {FONTS.map(font => (
                    <option key={font} value={font}>{font}</option>
                ))}
            </select>
        </div>
    );
};
