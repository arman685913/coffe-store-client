import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ToastContainer} from 'react-toastify';
import App from './App.jsx'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom"
import Main_Layout from './Main_Layout/Main_Layout.jsx';
import Home from './Components/Home.jsx';
import AddCoffee from './Components/AddCoffee.jsx';
import UpdateCoffee from './Components/UpdateCoffee.jsx';
import CoffeeDetails from './Components/CoffeeDetails.jsx';
import Login from './Components/Login.jsx';
import SignUp from './Components/SignUp.jsx';
import AuthProvider from './Context/AuthProvider.jsx';
import Users from './Components/Users.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Main_Layout,
    children : [
      {
        index : true, 
        Component : Home,
        loader : async () =>  {
          const res = await fetch('http://localhost:3000/coffees')
          const data = await res.json();
          return data;
        }
      },
      {
        path : "/addCoffee", 
        Component : AddCoffee
      },
      {
        path : "/login", 
        Component : Login
      },
      {
        path : "/signUp", 
        Component : SignUp
      },
      {
        path : "/users", 
        Component : Users,
        loader : async ({params}) => {
          const res = await fetch('http://localhost:3000/users')
          const data = await res.json();
          return data;
        }
      },
      {
        path : "/updateCoffee/:id", 
        Component : UpdateCoffee,
        loader : async ({params}) =>  {
          const res = await fetch(`http://localhost:3000/coffees/${params.id}`)
          const data = await res.json();
          return data;
        }
      },
      {
        path : "/coffees/:id", 
        Component : CoffeeDetails,
        loader : async ({params}) =>  {
          const res = await fetch(`http://localhost:3000/coffees/${params.id}`)
          const data = await res.json();
          return data;
        }
      },
    ]
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
    <RouterProvider router={router} />
    <ToastContainer />
    </AuthProvider>
  </StrictMode>,
)
