const Input = (props) => {
    return (
        <input type={props.type}
        placeholder={props.placeholder}
        className="input-field"
        />
    );
};

export default Input;