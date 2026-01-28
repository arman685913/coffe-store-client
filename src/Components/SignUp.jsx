import React, { useContext } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Context/AuthProvider';

const SignUp = () => {

    const { user, setUser, createUser } = useContext(AuthContext)

    const handleSignUp = e => {
        e.preventDefault()
        const form = e.target;

        const formData = new FormData(form)

        const { email, password, ...rest } = Object.fromEntries(formData.entries())




        createUser(email, password)
            .then((userCredential) => {
                // Signed up 
                const createdUser = userCredential.user;
                //
                const userProfileInfo = {
                    ...rest, email, password , 
                    creationTime : userCredential.user?.metadata?.creationTime,
                    lastSignInTime : userCredential.user?.metadata?.lastSignInTime
                }
                // ...
                setUser(createdUser)
                //update in database
                fetch('http://localhost:3000/users', {
                    method: "POST",
                    headers: {
                        'content-type': "application/json"
                    },
                    body: JSON.stringify(userProfileInfo)
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.insertedId) {
                            alert('User Set Done')
                        }
                    })
            })
            .catch((error) => {
                const errorMessage = error.message;
                console.log(errorMessage)
                // ..
            });
    }

    return (
        <div>
            <div className='flex justify-center items-center min-h-screen'>
                <form onSubmit={handleSignUp} className=" bg-base-200 border-base-300 rounded-box  border p-4">
                    <legend className="fieldset-legend">Create Account</legend>
                    <div className='flex gap-2 justify-center'>
                        <div>
                            <label className="label">Name</label>
                            <input name='name' type="text" className="input" placeholder="Name" required />

                            <label className="label">Phone</label>
                            <input name='phone' type="phone" className="input" placeholder="Phone" required />

                            <label className="label">Email</label>

                            <input name='email' type="email" className="input" placeholder="Email" required />
                        </div>
                        <div>
                            <label className="label">Photo</label>
                            <input name='photo' type="text" className="input" placeholder="Photo" required />

                            <label className="label">Password</label>
                            <input type="password" name='password' className="input" placeholder="Password" required />

                            <p>Already have account ? <Link className='text-red-600' to="/login">Login</Link> </p>

                            <button type='submit' className="btn btn-neutral mt-4">Sign-Up</button>
                        </div>
                    </div>
                    <p>{
                        user && user.name
                    }
                    </p>

                </form>
            </div>
        </div>
    );
};

export default SignUp;