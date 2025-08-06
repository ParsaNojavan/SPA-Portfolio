import Image from "./Image";
import React from "react";

export default function Tags(){
    return (
<div className="p-4 rounded-2xl border-[1px] border-borderGray flex flex-col gap-4">
    <h2 className="text-xl font-bold text-textGrayLight">My most using Techs</h2>
    
    <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2">
            <Image path="icons/35249cf1-1e2c-4fe2-bf52-a6b37ae238b0.png?updatedAt=1754433029333" alt="" w={40} h={40}/>
            <h3 className="text-textGrayLight font-bold">React JS</h3>
        </div>

        <div className="flex items-center gap-2">
            <Image path="icons/1cbd2261-854c-40ec-a8c0-eb54d6b293cc.png?updatedAt=1754433557155" alt="" w={40} h={40}/>
            <h3 className="text-textGrayLight font-bold">Angular</h3>
        </div>

        <div className="flex items-center gap-2">
            <Image path="icons/56ac7caf-6c92-42b0-87b3-20a54352586b.png?updatedAt=1754433852357" alt="" w={40} h={40}/>
            <h3 className="text-textGrayLight font-bold">Node JS</h3>
        </div>
        <div className="flex items-center gap-2">
            <Image path="icons/lg-661dcf10b6254-C-Sharp.webp" alt="" w={40} h={40}/>
            <h3 className="text-textGrayLight font-bold">C#</h3>
        </div>

        <div className="flex items-center gap-2">
            <Image path="icons/c-logo-icon-28389.png" alt="" w={40} h={40}/>
            <h3 className="text-textGrayLight font-bold">C++</h3>
        </div>

        <div className="flex items-center gap-2">
            <Image path="icons/javascript-39395.png" alt="" w={40} h={40}/>
            <h3 className="text-textGrayLight font-bold">JavaScript</h3>
        </div>
                <div className="flex items-center gap-2">
            <Image path="icons/icons8-typescript-96.png" alt="" w={40} h={40}/>
            <h3 className="text-textGrayLight font-bold">TypeScript</h3>
        </div>

        <div className="flex items-center gap-2">
            <Image path="icons/5848152fcef1014c0b5e4967.png" alt="" w={40} h={40}/>
            <h3 className="text-textGrayLight font-bold">Python</h3>
        </div>

        <div className="flex items-center gap-2">
            <Image path="icons/icons8-vue-js-96.png" alt="" w={40} h={40}/>
            <h3 className="text-textGrayLight font-bold">Vue JS</h3>
        </div>

        <div className="flex items-center gap-2">
            <Image path="icons/docker-b21b.png" alt="" w={40} h={40}/>
            <h3 className="text-textGrayLight font-bold">Docker</h3>
        </div>

        <div className="flex items-center gap-2">
            <Image path="icons/infrastructure.png" alt="" w={40} h={40}/>
            <h3 className="text-textGrayLight font-bold">MicroServices</h3>
        </div>
    </div>
</div>

    );
}