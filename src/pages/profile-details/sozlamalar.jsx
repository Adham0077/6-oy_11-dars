import React from 'react'
import user from '../../assets/prof-icons/p-user.svg'

export const Sozlamalar = () => {
    return (
        <div>
            <div className='bg-white p-8 w-[966px] rounded-sm'>
                <h2 className='text-[30px] font-bold'>Созламалар</h2>
                <div className='flex gap-5 items-center mt-14'>
                    <div className='border-2 border-[#3748a6] w-16 h-16 flex items-center rounded-full'>
                        <img src={user} alt="img" />
                    </div>
                    <p className='text-blue-600'>Сурат юклаш</p>
                </div>
                <div className='flex flex-col gap-1 pt-[45px] pb-[65px]'>
                    <p>Исмингиз</p>
                    <input className='p-3 w-[343px] border rounded-[14px]' type="text" placeholder='Исмингиз' />
                </div>
                <button className='bg-blue-600 py-2 w-[343px] text-center text-white rounded-[14px]'>Сақлаш</button>
            </div>
        </div>
    )
}
