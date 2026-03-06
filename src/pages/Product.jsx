import axios from 'axios'
import React, { useEffect, useState } from 'react'
import SingleProduct from '../components/SingleProduct'

const Product = () => {

    const [data, setData] = useState([])


    useEffect(() => {
    console.log("Sorğu başladı..."); 
    
    axios.get('https://dummyjson.com/carts')
        .then(res => {
            setData(res.data.carts)
        })
        
}, []);
    return (
        <>
        <div>
            <div className="container-fluid">
                 <div className="row g-5" style={{marginRight: "20px", marginLeft: "20px"}}>
                {data.map((item)=>(
               
                        <SingleProduct
                        key={item.id}
                        data={item}
                        thumbnail={item.products[0].thumbnail}
                        title={item.products[0].title}
                        price={item.products[0].price}
                        />                   
                
                ))}
                </div>
            </div>
        </div>
        </>
    )
}

export default Product