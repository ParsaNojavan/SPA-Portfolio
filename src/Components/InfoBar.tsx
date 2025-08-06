import Link from "next/link";
import React from "react";
import Image from "@/Components/Image";
import { link } from "fs";


function InfoBar() {
  return (
    <div className="h-screen sticky top-0 flex flex-col justify-between pt-2 pb-8 mr-5">
      {/* لوگو */}
      <div className="flex flex-col gap-4 text-lg items-center">
            <div className="relative w-40 h-40 rounded-full overflow-hidden">
              <Image path="icons/photo_2024-12-15_18-45-48.jpg?updatedAt=1754435003856" alt="parsanojavan" tr={true}/>
            </div>
            <h1 className="text-textGrayLight font-bold">Parsa Nojavan</h1>
            <span className="text-textGray text-sm">Full Stack Developer</span>
            <div className="p-4 rounded-2xl border-[1px] border-borderGray flex flex-col gap-4">
              <h1 className="text-textGrayLight font-bold">Hello , my name is Parsa</h1>
              <span className="text-textGray text-sm">im a Lorem ipsum, dolor sit amet consectetur adipisicing elit. Similique quibusdam saepe veniam quia animi iste, natus modi fugiat qui eos nihil ipsam cumque odio sapiente! Iste ad quis maiores corporis!</span>
            </div>
            <div className="p-4 rounded-2xl border-[1px] border-borderGray flex flex-col gap-4">
              <span className="text-textGray text-sm"> 
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima ullam illum perferendis temporibus quod quae minus quidem, maxime quaerat eaque praesentium dicta, non sed molestiae laudantium vel optio laboriosam soluta!
              </span>
            </div>
      </div>
    </div>
  );
}

export default InfoBar;
