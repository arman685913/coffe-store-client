import React from 'react';
import { useLoaderData } from 'react-router';

const CoffeeDetails = () => {
    const coffee = useLoaderData();
    const {photo ,taste, name , details ,price ,supplier} = coffee;
    return (
        <div className='flex justify-center min-h-screen items-center'>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure>
                    <img
                        src={photo}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">
                        {name}
                        <div className="badge badge-secondary">{price} TK.</div>
                    </h2>
                    <p>{details}</p>
                    <div className="card-actions justify-end">
                        <div className="badge badge-outline">{taste}</div>
                        <div className="badge badge-outline">{supplier}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoffeeDetails;