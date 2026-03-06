import React from 'react'
import slider from '../assets/images/slider.png'
import { Route } from 'react-router-dom'
import Product from './Product'
import { useTranslation } from 'react-i18next'

const Home = () => {
    const {t} = useTranslation();
    return (
        <>
            <main>
                <div className="container-fluid">
                    <div className="home-logo">
                        <img src={slider} alt="" />
                        <div className="logo-text">
                            <h1>
                                {t("home.h1headphones")}
                            </h1>
                            <p className='mt-4'>
                               {t("home.pheadphones")}
                            </p>
                            <button className='by-product mt-3'>{t("home.by-product")}</button>
                            <button className='check-all mt-3'>{t("home.check-all")}</button>
                            <p className='mt-4'></p>
                        </div>
                    </div>
                </div>
            </main>

            <div>
                <Product/>
            </div>
        </>
    )
}

export default Home