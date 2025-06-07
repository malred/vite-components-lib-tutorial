import * as React from "react";
import './button.css'

const Button = ({size, children}) => {
    const classname =`base ${size}`

    return (
        <button
            className={classname}
        >
            {children}
        </button>
    );
};

export default Button;