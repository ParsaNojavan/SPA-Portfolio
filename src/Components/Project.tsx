import React from "react";
import ProjectInfo from "./ProjectInfo";
import Image from "@/Components/Image";

interface Link{
    ProjectPath : string
    UserPath : string
}

async function Project(props:Link){

    const{projectPath,userPath}=props

    return(


        <div className="p-4 border-y-[1px] border-borderGray">
            {/* محتوای پست */}
            <div className="flex gap-4">
                {/* لوگو */}
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                    <Image path={userPath} alt="ParsaNojavan" w={100} h={100} tr={true}/>
                </div>
                {/* محتوا */}
                <div className="flex-1 flex flex-col gap-2">
                    {/* بالا */}
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                            <h2 className="font-bold text-md">Parsa Nojavan</h2>
                        </div>
                        <ProjectInfo/>
                    </div>
                    {/* متن پست و رسانه */}
                    <p className="text-textGray text-md font-bold">
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Minima dignissimos, quod quia quo magni sapiente cum a recusandae et perferendis assumenda veritatis saepe rerum illum numquam, est necessitatibus, placeat ipsa.
                    </p>
                    {
                        <Image path={projectPath} w={500} h={300} className={`rounded-[10px]`}
                        alt=""/>
                    }
                </div>
            </div>
        </div>
    );
}

export default Project;