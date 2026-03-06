import React from 'react'
import appstore from '../assets/images/app-store.png'
import googleplay from '../assets/images/google-play.png'
import { useTranslation } from 'react-i18next'
import i18n from '../i18n/i18n'

const Footer = () => {
    const {t} = useTranslation();

    const changeLanguage=(language)=>{
        i18n.changeLanguage(language)
        localStorage.setItem("lang", language)

    }
    return (
        <>
            <footer>
                <div className="foot-section">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="foot-sec-one col-4 mt-5 mb-5">
                                <div className="foot-social-media">
                                    <h6>{t("footer.s-media")}</h6>
                                    <i class="fa-brands fa-square-facebook me-2"></i>
                                    <i class="fa-brands fa-twitter me-2"></i>
                                    <i class="fa-brands fa-pinterest-p me-2"></i>
                                    <i class="fa-brands fa-instagram me-2"></i>
                                    <i class="fa-brands fa-whatsapp me-2"></i>
                                    <i class="fa-regular fa-paper-plane"></i>
                                </div>
                                <div className="apps mt-4">
                                    <h6 style={{fontSize: "15px"}}>{t("footer.d-apps")}</h6>
                                    <img className='ms-3' src={appstore} alt="" />
                                    <img className='ms-3' src={googleplay} alt="" />
                                </div>
                                <div className="foot-subscribe mt-4">
                                    <h5>{t("footer.subscribe")}</h5>
                                    <div className="input-group mb-3">
                                        <input style={{backgroundColor: "black", color: "white"}} type="text" className="form-control" placeholder="Recipient’s username " aria-label="Recipient’s username" aria-describedby="button-addon2" />
                                        <button style={{backgroundColor: "black", color: "white"}} className="btn btn-outline-secondary" type="button" id="button-addon2">{t("footer.submit")}</button>
                                    </div>
                                </div>
                                <div className="foot-call mt-5">
                                    <div className="cal-headphone"><i class="fa-solid fa-headphones"></i></div>
                                    <div className="coll-text ms-3 mt-1"><h6><p style={{fontSize: "20px"}}>{t("footer.need-help")}</p>
                                        <span style={{fontSize: "25px"}}>(500) 8001 8588, (500) 544 6550</span></h6></div>
                                </div>
                            </div>
                            <div className="col-1"></div>
                            <div className="foot-sec-two col-6 mt-5 mb-5">
                                <div className="row">
                                    <div className="col-3">
                                        <h5 className='ms-4'>{t("footer.a-electron")}</h5>
                                        <ul>
                                            <li>{t("footer.e-inside")}</li>
                                            <li>{t("footer.a-us")}</li>
                                            <li>{t("footer.company")}</li>
                                            <li>{t("footer.careers")}</li>
                                            <li>{t("footer.brands")}</li>
                                        </ul>
                                    </div>
                                    <div className="col-3">
                                        <h5 className='ms-4'>{t("footer.q-links")}</h5>
                                        <ul>
                                            <li>{t("footer.e-inside")}</li>
                                            <li>{t("footer.a-us")}</li>
                                            <li>{t("footer.company")}</li>
                                            <li>{t("footer.careers")}</li>
                                            <li>{t("footer.brands")}</li>
                                        </ul>
                                    </div>
                                    <div className="col-3">
                                        <h5 className='ms-4'>Policies</h5>
                                        <ul>
                                            <li>{t("footer.e-inside")}</li>
                                            <li>{t("footer.a-us")}</li>
                                            <li>{t("footer.company")}</li>
                                            <li>{t("footer.careers")}</li>
                                            <li>{t("footer.brands")}</li>
                                        </ul>
                                    </div>
                                    <div className="col-3">
                                        <h5 className='ms-4'>{t("footer.brands")}</h5>
                                        <ul>
                                            <li>Samsung</li>
                                            <li>Apple</li>
                                            <li>LG</li>
                                            <li>Bosch</li>
                                            <li>Beko</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-3">
                                        <h5 className='ms-4'>{t("footer.s-phones")}</h5>
                                        <ul>
                                            <li>{t("footer.o-tracking")}</li>
                                            <li>{t("footer.t-conditions")}</li>
                                            <li>{t("footer.p-policy")}</li>
                                            <li>{t("footer.tutorials")}</li>
                                            <li>FAQ</li>
                                        </ul>
                                    </div>
                                    <div className="col-3">
                                        <h5 className='ms-4'>Smart TV</h5>
                                        <ul>
                                            <li>{t("footer.o-tracking")}</li>
                                            <li>{t("footer.t-conditions")}</li>
                                            <li>{t("footer.p-policy")}</li>
                                            <li>{t("footer.tutorials")}</li>
                                            <li>FAQ</li>
                                        </ul>
                                    </div>
                                    <div className="col-3">
                                        <h5 className='ms-4'>{t("footer.accessories")}</h5>
                                        <ul>
                                            <li>{t("footer.o-tracking")}</li>
                                            <li>{t("footer.t-conditions")}</li>
                                            <li>{t("footer.p-policy")}</li>
                                            <li>{t("footer.tutorials")}</li>
                                            <li>FAQ</li>
                                        </ul>
                                    </div>
                                    <div className="col-3">
                                        <h5 className='ms-4'>{t("footer.bestseller")}</h5>
                                        <ul>
                                            <li>Iphone 14 Pro Max</li>
                                            <li>Iphone 13 Pro Max</li>
                                            <li>Samsung Note 21 Ultra</li>
                                            <li>Xiaomi Vacuum Cleaner</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer