import { getAllCategories } from '@/src/utilities/getAllCategories';
import Link from 'next/link';
import React from 'react';

const CategoriesList = async() => {
    const data = await getAllCategories();
    return (
        <div className='bg-gray-400 p-5 rounded-md '>
            <h2 className='text-2xl font-semibold'>Categories </h2>
            <div className="divider"></div>

            <div>
                {
                data?.map(category=> <Link key={category._id}
                href={`/categories/news?category=${category.category.toLowerCase()}`}
                >
                <button  className='btn  hover:scale-110  w-full rounded-lg bg-gray-500 text-white mb-5 py-5'> {category.category} </button>
                </Link>
                )}
            </div>
                    

        
        
        
      
        </div>
    );
};

export default CategoriesList;