import React from 'react';
import Techs from './Techs';
import Socials from './Socials';
import Link from 'next/link';

function LeftBar() {
    return (
        <div className='pt-4 flex flex-col gap-4 sticky top-0 h-max'>
            <Techs/>
            <Socials/>
        </div>
    );
}

export default LeftBar;