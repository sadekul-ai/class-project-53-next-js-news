import { getAllNews } from "@/src/utilities/getAllNews";
import Image from "next/image";
import React from "react";

const LatestNews = async () => {
  const data = await getAllNews();
  console.log(data.length);
  return (
    <div>
      <div className="card bg-base-100 shadow-sm">
        <figure>
          <Image className="w-full"
            src={data[0].thumbnail_url}
            width={500}
            height={500}
            alt="image"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{data[0].title}</h2>
          <p>{data[0].details}</p>
          <div className="card-actions">
            <button className="btn btn-primary rounded-2xl ">
              {data[0].category}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5 my-5">
        {data.slice(1, 5).map((news) => (
          <div key={news._id} className="card bg-base-100 shadow-sm">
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
        ))}
      </div>
    </div>
  );
};

export default LatestNews;
