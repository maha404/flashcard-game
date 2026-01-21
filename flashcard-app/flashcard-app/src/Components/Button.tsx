
import React from 'react';

interface props {
    text: string;
    onClick?: () => void;
    iconStart?: React.JSX.Element;
    iconEnd?: React.JSX.Element;
    variant: 'primary-button' | 'secondary-button';
}

function Button(props: props) {
    return (
        <button className={props.variant} onClick={props.onClick}> {props.iconStart}{props.text}{props.iconEnd} </button>
    )
}


export default Button;
