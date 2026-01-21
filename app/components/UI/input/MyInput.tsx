import { InputHTMLAttributes } from "react"
import styles from "./MyInput.module.css"


const MyInput = function (props: InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input className={styles.myInput} {...props}/>
    )
}

export default MyInput;