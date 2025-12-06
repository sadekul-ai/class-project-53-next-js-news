import Image from "next/image";
import React from "react";
import bannerImage from "@/src/assets/images/TheDragonNews.png";
import { getCurrentDate } from "@/src/utilities/getCurrentDate";


const Header = () => {
    const currentDate = getCurrentDate()
  return (
    <div className=" flex justify-center">
      <div className="text-center py-5">
        <Image src={bannerImage} alt="bannerImage" width="600" height="300"></Image>
        <p>Journalist Without Fear or Favour</p>
        <p>{currentDate}</p>
      </div>
    </div>
  );
};

export default Header;
