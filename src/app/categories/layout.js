import CategoriesList from '@/src/components/ui/CategoriesList/CategoriesList';
import React from 'react';

const layout = ({children}) => {
    return (
        <div className="flex justify-between p-5 gap-5">
      <div className="md:w-1/3 "> 
      
        <CategoriesList></CategoriesList>

      </div>
      <div className="md:w-2/3 "> {children} </div>
      
    </div>
    );
};

export default layout;