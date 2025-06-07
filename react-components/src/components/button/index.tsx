import * as React from "react";
import './button.css'

interface Props {
    size?: "lg" | "md" | "sm"
    children: React.ReactNode
}

const Button = ({size, children}: Props) => {
    const classname = "base " + size

    return (
        <button
            className={classname}
        >
            {children}
        </button>
    );
};

export default Button;