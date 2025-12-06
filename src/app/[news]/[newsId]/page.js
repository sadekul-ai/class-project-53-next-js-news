import { getSingleNews } from '@/src/utilities/getSingleNews';
import Image from 'next/image';
import React from 'react';

const NewsDetailsPage = async({params}) => {

    const details = await params;
    const newsId = details.newsId;
    const singleNews = await getSingleNews(newsId);

    return (
        <div className='m-10'>
            <div className="card bg-base-100 shadow-sm">
                    <figure>
                      <Image className="w-full"
                        src={singleNews.thumbnail_url}
                        width={500}
                        height={500}
                        alt="image"
                      />
                    </figure>
                    <div className="card-body">
                      <h2 className="card-title">{singleNews.title}</h2>
                      <p>{singleNews.details}</p>
                      <div className="card-actions">
                        <button className="btn btn-primary rounded-2xl ">
                          {singleNews.category}
                        </button>
                      </div>
                    </div>
                  </div>
        </div>
    );
};

export default NewsDetailsPage;