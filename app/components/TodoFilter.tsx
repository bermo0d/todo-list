import MySelect from "./UI/select/MySelect";


interface Props {
    options: {value: string; name: string}[];
    value: string;
    onChange: (filter: string) => void
}

const TodoFilter = ({options, value, onChange}: Props) => {
    return (
        <MySelect options={options} value={value} onChange={onChange} />
    )
}

export default TodoFilter;