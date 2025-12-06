import { getAllCategoriesNews } from '@/src/utilities/getAllCategoriesNews';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Categories = async({searchParams}) => {
    const params = await searchParams;
    const categoryName = params.category;
    const data = await getAllCategoriesNews(categoryName);
    
    return (
        <div>
            <div className="grid grid-cols-2 gap-5 ">
                    {data?.map((news) => <Link key={news._id} href={`/${news.category}/${news._id}`}>
                    <div  className="card bg-base-100 shadow-sm">
                        <figure>
                          <Image className="w-full"
                            src={news?.thumbnail_url}
                            width={500}
                            height={500}
                            alt="image"
                          />
                        </figure>
                        <div className="card-body">
                          <h2 className="card-title">{news?.title}</h2>
                          <p>{news?.details}</p>
                          <div className="card-actions">
                            <button className="btn btn-primary rounded-2xl ">
                              {news?.category}
                            </button>
                          </div>
                        </div>
                      </div>
                    </Link>
                      
                    )}
                  </div> 
        </div>
    );
};

export default Categories;