import { getAllNews } from "@/src/utilities/getAllNews";
import { getCurrentDate } from "@/src/utilities/getCurrentDate";
import Image from "next/image";
import React from "react";

const Sidebar = async () => {
  const data = await getAllNews();
  const currentDate = getCurrentDate() 
  return (
    <div>
      <div className="card bg-base-100 shadow-sm">
        <figure>
          <Image className="w-full"
            src={data[5].thumbnail_url}
            width={500}
            height={500}
            alt="image"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{data[5].title}</h2>
          <p>{data[5].details}</p>
          <div className="card-actions">
            <button className="btn btn-primary rounded-2xl ">
              {data[5].category}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 my-5">
        {data.slice(6, 15).map((news) => (
          <div key={news._id} className="flex items-center shadow-lg p-2 ">
            <figure>
              <Image className="w-full rounded"
                src={news?.thumbnail_url}
                width={150}
                height={150}
                alt="image"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{news?.title}</h2>
              <p className="text-purple-800">{news?.author.published_date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
