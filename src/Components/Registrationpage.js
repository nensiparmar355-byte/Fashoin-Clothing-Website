// import { Link } from "react-router-dom";
// function Registrationpage() {
//     return (
//         <div className="register-page">

//             <div className="register-box">

//                 <div className="register-left">
//                     <h1>Fashion & Clothing</h1>
//                     <h2>Welcome to Our Store</h2>
//                     <p>
//                         Discover your style with our latest fashion
//                         collection. Create your account and enjoy
//                         shopping with us.
//                     </p>
//                 </div>

//                 <div className="register-right">

//                     <h2>Create Account</h2>
//                     <p className="register-subtitle">
//                         Register to get started
//                     </p>

//                     <form>

//                         <div className="register-input">
//                             <label>Full Name</label>
//                             <input type="text" placeholder="Enter your full name" />
//                         </div>

//                         <div className="register-input">
//                             <label>Email Address</label>
//                             <input type="email" placeholder="Enter your email" />
//                         </div>

//                         <div className="register-input">
//                             <label>Phone Number</label>
//                             <input type="text" placeholder="Enter your phone number" />
//                         </div>

//                         <div className="register-input">
//                             <label>Username</label>
//                             <input type="text" placeholder="Enter username" />
//                         </div>

//                         <div className="register-input">
//                             <label>Password</label>
//                             <input type="password" placeholder="Enter password" />
//                         </div>

//                         <div className="register-input">
//                             <label>Confirm Password</label>
//                             <input type="password" placeholder="Confirm password" />
//                         </div>

//                         <div className="register-input">
//                             <label>Gender</label>
//                             <select>
//                                 <option>Select Gender</option>
//                                 <option>Male</option>
//                                 <option>Female</option>
//                                 <option>Other</option>
//                             </select>
//                         </div>

//                         <button type="button" className="register-btn">
//                             Register Now
//                         </button>

//                         <p className="login-text">
//                             Already have an account?
//                             <Link to="/login"> Login</Link>
//                         </p>

//                     </form>

//                 </div>

//             </div>

//         </div>
//     );
// }

// export default Registrationpage;






import { Link } from "react-router-dom";

function Registrationpage() {
    return (
        <div className="register-page">

            <div className="register-box">

                <div className="register-left">
                    <h1>Vesta.</h1>
                    <h2>Welcome to Our Store</h2>
                    <p>
                        Discover your style with our latest
                        fashion collection.
                    </p>
                </div>

                <div className="register-right">

                    <h2>Create Account</h2>
                    <p>Register to get started</p>

                    <form>

                        <label>Full Name</label>
                        <input type="text" id="input" placeholder="Enter full name" />

                        <label>Email Address</label>
                        <input type="email" placeholder="Enter email" />

                        <label>Phone Number</label>
                        <input type="text" placeholder="Enter phone number" />

                        <label>Username</label>
                        <input type="text" placeholder="Enter username" />

                        <label>Password</label>
                        <input type="password" placeholder="Enter password" />

                        <label>Confirm Password</label>
                        <input type="password" placeholder="Confirm password" />

                        <label>Gender</label>
                        <select>
                            <option>Select Gender</option>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </select>

                        <button type="button">Register Now</button>

                        <p className="login-text">
                            Already have an account?
                            <Link to="/Loginpage"> Login</Link>
                        </p>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default Registrationpage;
