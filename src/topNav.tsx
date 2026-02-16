import React from "react"

type Props =
{
    categories: string[];
    onSelect: (category:string) => void;
    images?: { [key : string]: string};

};

const TopNav: React.FC<Props> = ({ categories, onSelect }) => {
    return (
        <div className="fixed top-4 right-4 flex space-x-5 p-2 rounded-lg shadow-lg z-50">
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => onSelect(cat)}
                    className="
                    flex items-center
                    justify-center
                    w-14 h-13
                    bg-gray-200 rounded-full
                    text-sm font-medium
                    hover:scale-150 hover:bg-gray-300
                    transition-transform duration-500"
                >
                    {cat}
                </button>
            ))}
        </div>
    );
};

export default TopNav;