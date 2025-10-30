
import React from 'react';

interface IconProps {
    className?: string;
}

const YinYangIcon: React.FC<IconProps> = ({ className }) => (
    <svg 
        viewBox="0 0 24 24" 
        xmlns="http://www.w3.org/2000/svg" 
        className={className} 
        fill="none"
    >
        <circle cx="12" cy="12" r="10" stroke="black" strokeWidth="1.5" fill="white" />
        <path d="M12 2A10 10 0 0 0 12 22A5 5 0 0 0 12 12A5 5 0 0 1 12 2Z" fill="black" />
        <circle cx="12" cy="7" r="1.5" fill="white" />
        <circle cx="12" cy="17" r="1.5" fill="black" />
    </svg>
);

export default YinYangIcon;