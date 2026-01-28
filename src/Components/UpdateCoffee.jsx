import React from 'react';
import { useLoaderData } from 'react-router';
import { toast } from 'react-toastify';

const UpdateCoffee = () => {
    const coffee = useLoaderData()

    const { _id, photo, name, price, chef, supplier, taste, details } = coffee;

    const handleUpdateCoffee = e => {
        e.preventDefault();
        const form = e.target;

        const formData = new FormData(form);
        const newCoffee = Object.fromEntries(formData.entries())
        console.log(newCoffee)

        fetch(`http://localhost:3000/coffees/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': "application/json"
            },
            body: JSON.stringify(newCoffee)
        })
            .then(res => res.json())
            .then(data => {
                    form.reset()
                if (data.modifiedCount > 0) {
                    toast.success("Coffee Edited Successfully!");
                } else if (data.matchedCount > 0) {
                    toast.info("No changes were made.");
                }
            })
    };

    return (
        <div className='p-12'>
            <div className='p-4 text-center space-y-4'>
                <form onSubmit={handleUpdateCoffee}>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Name</label>
                            <input type="text" name='name' defaultValue={name} className="input w-full" placeholder="Enter Coffee Name" required />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Chef</label>
                            <input type="text" defaultValue={chef} name='chef' className="input w-full" placeholder="Enter coffee chef" required />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Supplier</label>
                            <input type="text" defaultValue={supplier} name='supplier' className="input w-full" placeholder="Enter coffee supplier" required />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Taste</label>
                            <input type="text" defaultValue={taste} name='taste' className="input w-full" placeholder="Enter coffee taste" required />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Price</label>
                            <input type="text" defaultValue={price} name='price' className="input w-full" placeholder="Enter coffee Price" required />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Details</label>
                            <input defaultValue={details} type="text" name='details' className="input w-full" placeholder="Enter coffee details" required />
                        </fieldset>
                    </div>
                    <fieldset className="fieldset bg-base-200 border-base-300 my-5 rounded-box border p-4">
                        <label className="label">Photo</label>
                        <input type="text" defaultValue={photo} name='photo' className="input w-full" placeholder="Enter photo URL" required />
                    </fieldset>
                    <button className='btn bg-amber-600 w-full' type='submit'>Add Coffee</button>
                </form>
            </div>
        </div>
    );
};

export default UpdateCoffee;