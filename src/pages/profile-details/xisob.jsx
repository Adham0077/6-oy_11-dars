import React from 'react'
import payme from '../../assets/prof-icons/payme.svg'
import click from '../../assets/prof-icons/click.svg'

export const Xisob = () => {
    return (
        <div className='bg-white p-5 w-[916px] rounded-sm'>
            <h1 className='text-3xl font-bold mb-8'>Э-Хисоб</h1>
            <div className='bg-blue-600 py-4 pl-6 mb-9 rounded-[20px]'>
                <p className='text-[16px] font-normal text-white'>Баланс</p>
                <p className='text-2xl font-bold text-white'>45 000 сўм</p>
            </div>
            <div className='border border-gray-200 p-5 mb-6 rounded-[20px]'>
                <img className='mx-auto' src={payme} alt="icon" />
            </div>
            <div className='border border-gray-200 p-5 mb-6 rounded-[20px]'>
                <img className='mx-auto' src={click} alt="icon" />
            </div>
        </div>
    )
}
