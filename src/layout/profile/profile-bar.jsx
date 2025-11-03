import React from 'react'
import { Link } from 'react-router-dom'
import icon1 from '../../assets/prof-icons/p-icon1.svg'
import icon2 from '../../assets/prof-icons/p-icon2.svg'
import icon3 from '../../assets/prof-icons/p-icon3.svg'
import icon4 from '../../assets/prof-icons/p-icon4.svg'
import icon5 from '../../assets/prof-icons/p-icon5.svg'
import icon6 from '../../assets/prof-icons/p-icon6.svg'


export const ProfileBar = () => {
    return (
        <div className='w-[288px] h-[345px] bg-white pl-6 pt-8 rounded-sm'>
            <Link to={"/profile"}>
                <ul className='flex gap-4 mb-2.5'>
                    <li>
                        <img src={icon1} alt="icon1" />
                    </li>
                    <li className='text-[18px] font-bold'>
                        Обуна бўлиш
                    </li>
                </ul>
            </Link>
            <Link to={"/profile/xisob"}>
                <ul className='flex gap-4 mb-2.5'>
                    <li>
                        <img src={icon2} alt="icon1" />
                    </li>
                    <li className='text-[18px] font-bold'>
                        Э-Хисоб
                    </li>
                </ul>
            </Link>
            <Link to={"/"}>
                <ul className='flex gap-4 mb-2.5'>
                    <li>
                        <img src={icon3} alt="icon1" />
                    </li>
                    <li className='text-[18px] font-bold'>
                        Китобларим
                    </li>
                </ul>
            </Link>
            <Link to={"/"}>
                <ul className='flex gap-4 mb-2.5'>
                    <li>
                        <img src={icon4} alt="icon1" />
                    </li>
                    <li className='text-[18px] font-bold'>
                        Сақланганлар
                    </li>
                </ul>
            </Link>
            <Link to={"/profile/sozlamalar"}>
                <ul className='flex gap-4 mb-2.5'>
                    <li>
                        <img src={icon5} alt="icon1" />
                    </li>
                    <li className='text-[18px] font-bold'>
                        Созламалар
                    </li>
                </ul>
            </Link>
            <Link to={"/"}>
                <ul className='flex gap-4 mb-2.5'>
                    <li>
                        <img src={icon6} alt="icon1" />
                    </li>
                    <li className='text-[18px] font-bold'>
                        Тунги режим
                    </li>
                </ul>
            </Link>
        </div>
    )
}
