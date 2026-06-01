import Card from "./Card/Card";
import Input from "./Input";
import Button from "./Button";
import Heading from "./Heading";

const Signup = () => {
    return (
            <Card >
            <Heading id = "login" text = "SIGNUP"/>
            <Input type="text" placeholder="👤 Username"/>
            <Input type="password" placeholder="✉️ E-mail"/>
            <Input type="password" placeholder="🔒 Password"/>
            <Input type="password" placeholder="🔒 Confirm Password"/>

            <Button text="CREATE ACCOUNT" />

            <p className="login-text">
          Already have an account?
          <span> Login here</span>
        </p>
            </Card>
    );
};

export default Signup;