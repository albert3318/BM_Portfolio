import React, { useState } from "react";
import type { CSSProperties } from "react";


type Props = {
  categories: string[];
  onSelect: (category: string) => void; //=> denotes a function variable.
  //Shape FUN: (input: type) => returnVal. General rule.

  images?: { [key: string]: string }; // [key: type]: value denoates a map
  selected: string;
};

//TopNav, name of the function.
//React.FC = Prepares properties of a React Function Call.
//<Props> = Expects input of structure 'Props'
//The rest of the inputs are just inputs.
const TopNav: React.FC<Props> = ({ categories, onSelect, images, selected }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  //[hovered, setHovered] = Fractured.
  //useState<string|null> = useState can either be string or null.
  //(null) means default is just null.
  //useState returns 2 things.
  //[0] goes to hovered, [1] to setHovered.
  const [pulsing, setPulsing] = useState<string | null>(null);
  //Same logic as above.

  return (
    //Sets up structure of item.
    <div className="fixed top-4 right-4 flex space-x-6 p-2 rounded-lg shadow-lg z-50">
      {categories.map((cat) => {
        const hasImage = !!images?.[cat];

        // Inline style for pulse animation
        const pulseStyle: CSSProperties = pulsing === cat
          ? {
              animation: "pulseOnce 0.8s ease-out forwards",
            }
          : {};

        return (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            onMouseEnter={() => {
              setHovered(cat);
              setPulsing(cat);
            }}
            onMouseLeave={() => setHovered(null)}
            className="
              nav-btn
              group
              relative
              flex items-center
              justify-center
              w-20 h-13
              bg-gray-200 rounded-full
              text-sm font-medium
              hover:scale-150 hover:bg-gray-300
              transition-transform duration-500
            "
          >
            <div className="relative w-12 h-12 flex items-center justify-center">
              {/* ---------- ONE-TIME BACKDROP SHADER/GLOW ---------- */}
              {hasImage && (
                <>
                  <div
                    className="absolute inset-0 z-0 pointer-events-none"
                    style={{
                      ...pulseStyle,
                      borderRadius: "50%",
                      background: "radial-gradient(circle, rgba(92, 204, 235, 0.78), transparent 70%)",
                      opacity: pulsing === cat ? 1 : 0,
                    }}
                    onAnimationEnd={() => setPulsing(null)}
                  />
                  <div
                    className="absolute inset-0 z-10 pointer-events-none"
                    style={{
                      ...pulseStyle,
                      borderRadius: "50%",
                      boxShadow: "0 0 8px rgba(0,200,255,0.6), 0 0 16px rgba(0,200,255,0.4)",
                      opacity: pulsing === cat ? 1 : 0,
                    }}
                    onAnimationEnd={() => setPulsing(null)}
                  />
                </>
              )}

              {/* ---------- ICON ---------- */}
              {hasImage ? (
                <img
                  src={images![cat]}
                  alt={cat}
                  className="w-4/5 h-4/5 object-contain z-20 transition-transform duration-500 group-hover:scale-150"
                />
              ) : (
                <span className="z-20 text-xs">{cat}</span>
              )}
            </div>
          </button>
        );
      })}

      {/* Inline keyframes in a style tag */}
      <style>
        {`
          @keyframes pulseOnce {
            0% { transform: scale(1); opacity: 0.6; }
            50% { transform: scale(1.3); opacity: 0.3; }
            100% { transform: scale(1.5); opacity: 0; }
          }
        `}
      </style>
    </div>
  );
};

export default TopNav;
