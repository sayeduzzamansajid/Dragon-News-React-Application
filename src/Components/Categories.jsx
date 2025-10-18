import React, { use } from 'react';
import { NavLink } from 'react-router';

const categoryPromise = fetch('/categories.json').then(res => res.json())

const Categories = () => {
    const categories = use(categoryPromise)
    return (
        <div>
            <h2 className='font-bold'>All Categories <span className='text-sm text-gray-500 mr-3'>({categories.length})</span> </h2>

            <div className='cateCard mt-6 grid grid-cols-1'>
                {
                    categories.map(catgry =>
                        <NavLink 
                            className="pl-8 py-3 rounded-lg hover:bg-stone-50 text-gray-500 font-semibold"
                            key={catgry.id}
                            to={`/category/${catgry.id}`} >
                            {
                                catgry.name
                            }
                        </NavLink>)
                }
            </div>
        </div>
    );
};

export default Categories;