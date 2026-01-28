import React, { createContext, useState } from 'react';
import {createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import auth from '../Firebase/firebaseProvider';

export const AuthContext = createContext();

const AuthProvider = ({children}) => {

    const [user , setUser] = useState(null)

    const createUser = (email,password) => {
        return createUserWithEmailAndPassword(auth, email, password) 
    }
    const signIn = (email,password) => {
        return signInWithEmailAndPassword(auth, email, password) 
    }

    const data = {
        user , setUser , createUser , signIn
    }



    return (
        <AuthContext value={data}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;