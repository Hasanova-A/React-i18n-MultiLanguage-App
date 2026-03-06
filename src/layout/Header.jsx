import React from 'react'
import logo from '../assets/images/logo.png'
import i18n from '../i18n/i18n'
import { useTranslation } from 'react-i18next';

const Header = () => {
    const {t} = useTranslation();

    const changeLanguage=(language)=>{
        i18n.changeLanguage(language)
        localStorage.setItem("lang", language)
    }
    return (
        <>

            <header>
                <div className="head-sec-one">
                    <div className="container-fluid">
                        <nav className="navbar navbar-expand-lg">
                            <div className="container-fluid">
                                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                    <li className="nav-item dropdown">
                                        <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            {t("header.lang")}
                                        </a>
                                        <ul className="dropdown-menu">
                                            <li><a className="dropdown-item" href="#">{t("header.eng")}</a></li>
                                            <li><a className="dropdown-item" href="#">{t("header.arabic")}</a></li>
                                            <li><a className="dropdown-item" href="#">{t("header.chinese")}</a></li>
                                        </ul>
                                    </li>
                                    <li className="nav-item dropdown">
                                        <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                           {t("header.country")}
                                        </a>
                                        <ul className="dropdown-menu">
                                            <li><a className="dropdown-item" href="#">United States (USD)</a></li>
                                            <li><a className="dropdown-item" href="#">Deutschland (EUR)</a></li>
                                            <li><a className="dropdown-item" href="#">Japan (JPY)</a></li>
                                        </ul>
                                    </li>
                                    <li className="nav-item dropdown">
                                        <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            {t("header.q-help")}
                                        </a>
                                        <ul className="dropdown-menu">
                                            <li><a className="dropdown-item" href="#">ORDER TRACKING</a></li>
                                            <li><a className="dropdown-item" href="#">CONTCT</a></li>
                                            <li><a className="dropdown-item" href="#">FAQ</a></li>
                                            <li><a className="dropdown-item" href="#">FIND US</a></li>
                                        </ul>
                                    </li>
                                </ul>

                                <div className="collapse navbar-collapse " id="navbarSupportedContent">
                                    <div className="shipping navbar-nav mx-auto mb-2 mb-lg-0" href="#"><p><i className="fa-regular fa-message"></i> {t("header.shipping")}</p></div>

                                    <div className="sec-one-icons" role="search">
                                        <button className='lang-btn currentLang' onClick={()=>changeLanguage("az")}>AZ</button>
                                        <button className='lang-btn currentLang' onClick={()=>changeLanguage("en")}>EN</button>
                                        {/* <i className="fa-brands fa-facebook-f"></i>
                                        <i className="fa-brands fa-instagram ms-3"></i>
                                        <i className="fa-brands fa-x-twitter ms-3"></i>
                                        <i className="fa-solid fa-phone ms-3"></i> */}
                                    </div>
                                </div>
                            </div>
                        </nav>
                    </div>
                </div>

                <div className="head-sec-two">
                    <div className="container-fluid">
                        <nav className="navbar navbar-expand-lg">
                            <div className="container-fluid">
                                <img width={120} src={logo} alt="" />
                                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                                    <div className="search d-flex mx-auto" role="search">
                                        <input className="form-control" type="search" placeholder="Search" aria-label="Search" />
                                        <button className="" type="submit"><i className="fa-solid fa-magnifying-glass"></i></button>
                                    </div>
                                    <div className="sec-two-icons">
                                        <i className="wp fa-brands fa-whatsapp mt-1"></i>
                                        <div className="num ms-2 mt-2">
                                            <p>280 900 3434</p>
                                        </div>
                                        <i className="fa-solid fa-bag-shopping ms-4 mt-2"></i>
                                        <i className="fa-solid fa-rotate ms-2 mt-2"></i>
                                        <i className="fa-regular fa-heart ms-2 mt-2"></i>
                                        <i className="fa-regular fa-circle-user ms-2 mt-2"></i>
                                        <i className="fa-solid fa-bell ms-2 mt-2" style={{ color: "#FFD266" }}></i>
                                    </div>

                                </div>
                            </div>
                        </nav>
                    </div>
                </div>

                <div className="head-sec-three">
                    <div className="container-fluid">
                        <nav className="navbar navbar-expand-lg" style={{padding: "0", marginLeft: "30px", marginRight: "30px"}}>
                            <div className="container-fluid">
                                <div className="burger navbar-brand" href="#">
                                    <li className="nav-item dropdown">
                                            <a className="nav-link dropdown-toggle" style={{color: "white"}} href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                <i className="fa-solid fa-bars"></i> {t("header.categories")}
                                            </a>
                                            <ul className="dropdown-menu">
                                                <li><a className="dropdown-item" href="#">Action</a></li>
                                                <li><a className="dropdown-item" href="#">Another action</a></li>
                                                <li><hr className="dropdown-divider" /></li>
                                                <li><a className="dropdown-item" href="#">Something else here</a></li>
                                            </ul>
                                        </li>
                                   </div>
                               
                                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                                    <ul className="pages navbar-nav me-auto mb-2 mb-lg-0">
                                        <li className="nav-item dropdown">
                                            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                {t("header.home")}
                                            </a>
                                            <ul className="dropdown-menu">
                                                <li><a className="dropdown-item" href="#">Action</a></li>
                                                <li><a className="dropdown-item" href="#">Another action</a></li>
                                                <li><hr className="dropdown-divider" /></li>
                                                <li><a className="dropdown-item" href="#">Something else here</a></li>
                                            </ul>
                                        </li>
                                        <li className="nav-item dropdown">
                                            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                {t("header.shop")}
                                            </a>
                                            <ul className="dropdown-menu">
                                                <li><a className="dropdown-item" href="#">Action</a></li>
                                                <li><a className="dropdown-item" href="#">Another action</a></li>
                                                <li><hr className="dropdown-divider" /></li>
                                                <li><a className="dropdown-item" href="#">Something else here</a></li>
                                            </ul>
                                        </li>
                                        <li className="nav-item dropdown">
                                            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                {t("header.pages")}
                                            </a>
                                            <ul className="dropdown-menu">
                                                <li><a className="dropdown-item" href="#">Action</a></li>
                                                <li><a className="dropdown-item" href="#">Another action</a></li>
                                                <li><hr className="dropdown-divider" /></li>
                                                <li><a className="dropdown-item" href="#">Something else here</a></li>
                                            </ul>
                                        </li>
                                        <li className="nav-item dropdown">
                                            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                {t("header.features")}
                                            </a>
                                            <ul className="dropdown-menu">
                                                <li><a className="dropdown-item" href="#">Action</a></li>
                                                <li><a className="dropdown-item" href="#">Another action</a></li>
                                                <li><hr className="dropdown-divider" /></li>
                                                <li><a className="dropdown-item" href="#">Something else here</a></li>
                                            </ul>
                                        </li>
                                        <li className="nav-item dropdown">
                                            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                {t("header.mega-menu")}
                                            </a>
                                            <ul className="dropdown-menu">
                                                <li><a className="dropdown-item" href="#">Action</a></li>
                                                <li><a className="dropdown-item" href="#">Another action</a></li>
                                                <li><hr className="dropdown-divider" /></li>
                                                <li><a className="dropdown-item" href="#">Something else here</a></li>
                                            </ul>
                                        </li>
                                    </ul>
                                    <div className="d-flex mt-2" style={{fontSize: "14px", fontWeight: "400"}}>
                                        <p style={{color: "#019267"}}>{t("header.flash-deals")}</p>
                                        <p className="ms-3" style={{color: "#1E96FC"}}>{t("header.mega-menu")}</p>
                                        <p className="ms-3" style={{color: "#072ACB"}}>{t("header.s-sale")}</p>
                                        <p className="ms-3" style={{color: "#EE4B4B"}}>{t("header.outlet")}</p>
                                    </div>
                                </div>
                            </div>
                        </nav>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header