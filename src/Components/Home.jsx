import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import BodyCard from './BodyCard';
import Swal from 'sweetalert2';

const Home = () => {
    const allCoffee = useLoaderData();
    const [coffees, setCoffees] = useState(allCoffee)
    // console.log(allCoffee)


    const handleDelete = (id) => {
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

                fetch(`http://localhost:3000/coffees/${id}`, {
                    method: "DELETE"
                })
                    .then(res => res.json())
                    .then(data => {

                        const reemaining = coffees.filter(coffee => coffee._id != id)
                            setCoffees(reemaining)

                        if (data.deletedCount) {

                            Swal.fire({
                                title: "Deleted!",
                                text: "Your coffee has been deleted.",
                                icon: "success"
                            });
                        }
                    })
            }
        });
    }

    return (
        <div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                {
                    coffees.map(coffee => <BodyCard handleDelete={handleDelete} key={coffee._id} coffee={coffee}></BodyCard>)
                }
            </div>
        </div>
    );
};

export default Home;