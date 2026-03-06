import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import slugify from 'react-slugify'

const SingleProduct = ({id, title, thumbnail, price}) => {




    return (
        <>
            <div className='single col-12 col-sm-6 col-md-3'>
                <div className="card">
                    <img src={thumbnail} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">{title}</h5>  
                        <p>{price}</p>                    
                            <Link to={`/product/${slugify(title)}`} className="btn btn-primary">View More</Link>             
                    </div>
                </div>

            </div>
        </>
    )
}

export default SingleProduct