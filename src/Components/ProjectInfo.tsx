import React from 'react'
import Image from './Image'

function ProjectInfo(){
    return (
        <div className='cursor-pointer w-4 h-4 relative'>
            <Image path='icons/infoMore.svg' alt="" w={16} h={16} />
        </div>
    );
}

export default ProjectInfo;