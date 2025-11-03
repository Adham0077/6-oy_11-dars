import React from 'react'
import img from '../../assets/prof-icons/p-obuna.svg'

export const Obuna = () => {
    return (
        <div>
            <div className='bg-amber-600 relative rounded-sm'>
                <img src={img} alt="img" />
                <h1 className='absolute top-8 left-8 text-[26px] font-bold text-white w-[331px]'>Узингиз севган булимга обуна бўлинг</h1>
            </div>
            <div className='flex justify-between w-[966px] h-[463px] bg-white my-6 p-8 rounded-sm'>
                <div>
                    <h1 className='text-[30px] font-bold mb-[30px]'>Обуна</h1>
                    <p className='text-[14px] font-medium'>Обуна давом этиш вакти</p>
                    <input type="text" className='border border-gray-200 mb-6 rounded-sm' />
                    <p className='text-[14px] font-medium'>Булимни танланг</p>
                    <input type="text" className='border border-gray-200 mb-6 rounded-sm' />
                    <h3 className='text-[20px] font-bold mb-[30px]'>Обуна 30 кун давом этади</h3>
                </div>
                <div>
                    <ul className='w-[368px] bg-gray-200 p-4 my-[34px]'>
                        <li className='flex justify-between'>
                            <p>Бошланиш вакти</p>
                            <p>12/09/2021</p>
                        </li>
                        <li className='flex justify-between'>
                            <p>Якунланиш вакти</p>
                            <p>12/10/2021</p>
                        </li>
                        <li className='flex justify-between'>
                            <p>Обуна нархи</p>
                            <p>12 000 сум</p>
                        </li>
                    </ul>
                    <div className='bg-blue-600 py-2 text-[16px] font-medium text-white text-center rounded-2xl'>
                        Обуна булиш
                    </div>
                </div>
            </div>
        </div>
    )
}
