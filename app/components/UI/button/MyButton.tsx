import { ButtonHTMLAttributes } from "react";
import styles from "./MyButton.module.css"

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: string;
}

const MyButton = function ({children, ...props}: Props) {
    return (
        <button className={styles.myButton} {...props}>
            {children}
        </button>
    )
}

export default MyButton;