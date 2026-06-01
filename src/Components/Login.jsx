import Card from "./Card/Card";
import Input from "./Input";
import Button from "./Button";
import Circle from "./Circle/Circle";
import Heading from "./Heading";


const Login = () => {
    return(
     <>

        <div className="login-container">
          {/* <div className="profile-image"></div> */}

        <Card >

          <Circle />
          <Heading id = "login" text = "LOGIN"/>
            <Input type="text" placeholder="👤 Username"/>
            <Input type="password" placeholder="🔒 Password"/>

            <div className="remember">
          <Input type="checkbox" id="remember" />
          <span>Remember me</span>
        </div>

            <Button text="LOGIN" />

             <p className="forgot">
          Forgot Username / Password?
        </p>

             
        </Card>
        </div>
        </>
    );
};

export default Login;