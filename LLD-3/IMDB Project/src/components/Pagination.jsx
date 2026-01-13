import React from "react";


function Pagination({ nextFn,prevFn,pageNo }) {
  return (
    <div className="w-full flex justify-center items-center p-4 bg-gray-400 h-[50px]">
      <div className='px-8' onClick={prevFn}> <i class="fa-solid fa-backward"></i></div>
      <div>{pageNo}</div>
      <div className='px-8' onClick={nextFn}> <i class="fa-solid fa-forward"></i> </div>
    </div>
  );
}

export default Pagination;
