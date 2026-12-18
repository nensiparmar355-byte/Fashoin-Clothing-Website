
import { Link } from "react-router-dom";

function Loginpage() {
    return (
        <div className="login-page">

            <div className="login-box">

                <div className="login-left">
                    <h1>Vesta.</h1>
                    <h2>Welcome Back!</h2>
                    <p>
                        Login to explore our latest fashion
                        collection and enjoy shopping.
                    </p>
                </div>

                <div className="login-right">

                    <h2>Login Account</h2>
                    <p>Enter your details to login</p>

                    <form>

                        <label>Username</label>
                        <input type="text" placeholder="Enter username" />

                        <label>Password</label>
                        <input type="password" placeholder="Enter password" />

                        <button type="button">Login Now</button>

                        <p>
                            Don't have an account?
                            <Link to="/Registrationpage"> Register</Link>
                        </p>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default Loginpage;
