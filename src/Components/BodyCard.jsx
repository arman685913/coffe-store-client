import React from 'react';
import { Link } from 'react-router';

const BodyCard = ({ coffee , handleDelete}) => {


    const { _id, photo, name, price, chef } = coffee;
    // console.log({ coffee })


    return (
        <div>
            <div className="card card-side bg-base-100 shadow-sm border-2">
                <figure>
                    <img
                        src={photo}
                    />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{name}</h2>
                    <p>Chef : {chef}</p>
                    <p>Price : {price}</p>
                    <div className="card-actions justify-end">
                        <div className="join join-vertical lg:join-horizontal space-y-2 border">
                            <Link to={`/coffees/${_id}`}  className="btn join-item">View</Link>
                            <Link to={`/updateCoffee/${_id}`}  className="btn join-item">Edit</Link>
                            <button onClick={() => handleDelete(_id) } className="btn join-item">Delete</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BodyCard;