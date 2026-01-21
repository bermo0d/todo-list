import { Todo } from "@/app/src/types/todo"
import styles from "./MySelect.module.css"


interface Props {
    options: {value: string; name: string}[];
    value: string;
    onChange: (filter: string) => void
}

const MySelect = ({options, value, onChange}: Props) => {
    return (
        <div className={styles.selectContainer}>
            <select className={styles.customSelect}
                value={value}
                onChange={event => onChange(event.target.value)}
            >
                {options.map(opt => 
                    <option value={opt.value} key={opt.value}>
                        {opt.name}
                    </option>
                )}
            </select>
      <span className={styles.selectArrow}>▼</span>
        </div>
    )
}

export default MySelect;