import Image from "./Image";
import React from "react";

export default function Socials(){
    return (
        <div className="p-4 rounded-2xl border-[1px] border-borderGray flex flex-col gap-4">
             {/* user card */}
            <div className="flex justify-between items-center">
                {/* عکس و اطالاعات */}
                <div className="flex items-center gap-2">
                    <div className="relative overflow-hidden w-10 h-10">
                        <Image path="icons/facebook.png" alt="profile" w={100} h={100} tr={true}/>
                    </div>
                     <div>
                        <h2 className="text-md font-bold">FaceBook</h2>
                        <span className="text-textGray text-sm">@parsanojavan</span>
                    </div>
                </div>
                {/* دکمه */}
                <button>
                      <Image path="icons/explore.svg" alt="profile" w={15} h={15}/>
                </button>
            </div>{/* user card */}
            <div className="flex justify-between items-center">
                {/* عکس و اطالاعات */}
                <div className="flex items-center gap-2">
                    <div className="relative overflow-hidden w-10 h-10">
                        <Image path="icons/instagram.png" alt="profile" w={100} h={100} tr={true}/>
                    </div>
                     <div>
                        <h2 className="text-md font-bold">Instagram</h2>
                        <span className="text-textGray text-sm">@parsw_nj</span>
                    </div>
                </div>
                {/* دکمه */}
                <button>
                      <Image path="icons/explore.svg" alt="profile" w={15} h={15}/>
                </button>
            </div>
                        {/* user card */}
            <div className="flex justify-between items-center">
                {/* عکس و اطالاعات */}
                <div className="flex items-center gap-2">
                    <div className="relative overflow-hidden w-10 h-10">
                        <Image path="icons/github (1).png" alt="profile" w={100} h={100} tr={true}/>
                    </div>
                     <div>
                        <h2 className="text-md font-bold">GitHub</h2>
                        <span className="text-textGray text-sm">parsanojavan</span>
                    </div>
                </div>
                {/* دکمه */}
                <button>
                      <Image path="icons/explore.svg" alt="profile" w={15} h={15}/>
                </button>
            </div>
            {/* user card */}
            <div className="flex justify-between items-center">
                {/* عکس و اطالاعات */}
                <div className="flex items-center gap-2">
                    <div className="relative overflow-hidden w-10 h-10">
                        <Image path="icons/google.png" alt="profile" w={100} h={100} tr={true}/>
                    </div>
                     <div>
                        <h2 className="text-md font-bold">Gmail</h2>
                        <span className="text-textGray text-sm">parsa.nojavan85@gmail.com</span>
                    </div>
                </div>
                {/* دکمه */}
                <button>
                      <Image path="icons/explore.svg" alt="profile" w={15} h={15}/>
                </button>
            </div>
        </div>
    );
}