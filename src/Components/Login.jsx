import React from 'react';
import { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Context/AuthProvider';

const Login = () => {

    const { setUser, signIn } = use(AuthContext)

    const handleLogin = e => {
        e.preventDefault()
        const form = e.target;

        const formData = new FormData(form)
        const { email, password } = Object.fromEntries(formData.entries())

        signIn(email, password)
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                setUser(user)
                const signInInfo = {
                    email,
                    lastSignInTime: userCredential.user?.metadata?.lastSignInTime
                }
                fetch('http://localhost:3000/users', {
                    method: "PATCH",
                    headers: {
                        'content-type': "application/json"
                    },
                    body: JSON.stringify(signInInfo)
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.acknowledged) {
                            alert('User Login Done')
                        }
                        console.log(data)
                    })
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorCode, errorMessage)
            });

    }

    return (
        <div>
            <div className='flex justify-center items-center min-h-screen'>
                <form onSubmit={handleLogin} className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Login</legend>

                    <label className="label">Email</label>
                    <input name='email' type="email" className="input" placeholder="Email" required />

                    <label className="label">Password</label>
                    <input type="password" name='password' className="input" placeholder="Password" required />

                    <p>New here ? <Link className='text-red-600' to="/signUp">Sign-Up</Link> </p>

                    <button type='submit' className="btn btn-neutral mt-4">Login</button>
                </form>
            </div>
        </div>
    );
};

export default Login;