const Card = (props) => {
    return (
        <div className="Card">
            <h2>{props.title}</h2>
            {props.children}
        </div>
    );
};

export default Card;