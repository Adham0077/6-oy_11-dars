import React from 'react'
import photo from "../../assets/prof-icons/photo-prof.png"

export const ProfileHead = () => {
    return (
        <div className='flex gap-[33px] bg-white p-6 mb-[60px] rounded-sm'>
            <div className='w-[163px] h-[163px]'>
                <img src={photo} alt="photo" />
            </div>
            <div>
                <h1 className='text-[30px] font-bold'>Суғдиёна Икромова</h1>
                <h3 className='text-[20px] font-medium my-2.5'>+998 90 253 77 53</h3>
                <p className='text-[20px] font-medium text-gray-400'>ID: 0001  Баланс: 45 000 сўм</p>
            </div>
        </div>
    )
}
