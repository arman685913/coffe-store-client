import { deleteUser } from 'firebase/auth';
import React, { useState } from 'react';
import { useContext } from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
import { AuthContext } from '../Context/AuthProvider';
import { toast } from 'react-toastify';

const Users = () => {

    const {user} = useContext(AuthContext)
    const initialUsers = useLoaderData()
    const [users, setUsers] = useState(initialUsers)

    const handleUserDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {

                deleteUser(user).then(() => {
                                // User deleted.
                                toast.success("user deleted successfully")
                            }).catch((error) => {
                                // An error ocurred
                                // ...
                                console.log(error)
                            });

                fetch(`http://localhost:3000/users/${id}`, {
                    method: "DELETE"
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount > 0) {

                            

                            const remaining = users.filter(user => user._id !== id)
                            setUsers(remaining)

                            Swal.fire({
                                title: "Deleted!",
                                text: "User has been deleted.",
                                icon: "success"
                            })
                        }
                    })
            }
        })
    }

    return (
        <div>
            <h1>Users : {users.length}</h1>
            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr>
                            <th>NO.</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Favorite Color</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            users.map((user, index) =>
                                <tr key={user._id}>
                                    <th>{index + 1}</th>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="avatar">
                                                <div className="mask mask-squircle h-12 w-12">
                                                    <img src={user.photo} />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="font-bold">{user.name}</div>
                                                <div className="text-sm opacity-50">{user.phone}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{user.email}</td>
                                    <td>Purple</td>
                                    <th className='flex flex-col justify-center items-center join'>
                                        <button className="btn btn-xs">Details</button>
                                        <button className="btn btn-xs">Edit</button>
                                        <button
                                            onClick={() => handleUserDelete(user._id)}
                                            className="btn btn-xs"
                                        >
                                            Delete
                                        </button>
                                    </th>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Users;
