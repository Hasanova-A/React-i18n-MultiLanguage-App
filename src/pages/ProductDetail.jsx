import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import slugify from 'react-slugify'

const ProductDetail = () => {


    const { slug } = useParams()
    const [data, setData] = useState(null)

    useEffect(() => {
        axios.get("https://dummyjson.com/carts")
            .then(res => {
                const findProduct = res.data.carts.find((item) => slugify(item.products[0].title) === slug)
                setData(findProduct)
            })
    }, [slug])
    return (
        <>

            <div className="detail mt-3 mb-3">
                <div className="col-2">
                    <div className="row">
                        <div className="card">
                            <img src={data?.products[0]?.thumbnail} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">{data?.products[0]?.title}</h5>
                                <p className="card-text">{data?.products[0]?.price}</p>
                                <Link to="/" href="#" className="btn btn-primary">Go Back</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default ProductDetail