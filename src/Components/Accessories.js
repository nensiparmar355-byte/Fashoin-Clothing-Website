function Accessories(){
    return(
        <>
         <main>

                <section className="section-pro">
                    <div className="container">
                        <div className="section-head">
                            <span class="pro-head">The edit</span>
                            <h2 class="pro-title" >Winter favourites</h2>
                        </div>

                        <a href="#shop" className="Link-underline"> ALL products →  </a>


                        <div className="cat-grid">

                            <a href="#shop" className="cat-tile">
                                <img src={require("../Assets/img8.png")} />


                                <div className="cat-img">
                                    {/* <span className="count">WOMEN · OUTERWEAR</span>
                                    <h3>The Marlowe Wool Coat</h3>
                                    <p className="wf-price">
                                        <span className="sale-price">$248</span> <span className="old-price">$310</span>
                                    </p> */}
                                </div>
                            </a>

                            <a href="#shop" className="cat-tile">
                                <img src={require("../Assets/img9.png")} />
                                {/* <p className="wf-category">MEN · TAILORING</p>
                                <h3 className="wf-product-name">Camden Relaxed Blazer</h3>
                                <p className="wf-price">$189</p> */}
                            </a>

                            <a href="#shop" className="cat-tile">
                                <img src={require("../Assets/img10.png")} />
                                {/* <p className="wf-category">WOMEN · DRESSES</p>
                                <h3 className="wf-product-name">Odette Silk Slip Dress</h3>
                                <p className="wf-price">$164</p> */}
                            </a>

                            <a href="#shop" className="cat-tile">
                                <img src={require("../Assets/img11.png")} />
                                {/* <p className="wf-category">MEN · OUTERWEAR</p>
                                <h3 className="wf-product-name">Field Waxed Jacket</h3>
                                <p className="wf-price">$228</p> */}
                            </a>

                        </div>









  <div className="cat-grid">

                            <a href="#shop" className="cat-tile">
                                <img src={require("../Assets/img12.png")} />


                                <div className="cat-img">
                                    <span className="count">WOMEN · OUTERWEAR</span>
                                    <h3>The Marlowe Wool Coat</h3>
                                    <p className="wf-price">
                                        <span className="sale-price">$248</span> <span className="old-price">$310</span>
                                    </p>
                                </div>
                            </a>

                            <a href="#shop" className="cat-tile">
                                <img src={require("../Assets/img13.png")} />
                                <p className="wf-category">MEN · TAILORING</p>
                                <h3 className="wf-product-name">Camden Relaxed Blazer</h3>
                                <p className="wf-price">$189</p>
                            </a>

                            <a href="#shop" className="cat-tile">
                                <img src={require("../Assets/img14.png")} />
                                <p className="wf-category">WOMEN · DRESSES</p>
                                <h3 className="wf-product-name">Odette Silk Slip Dress</h3>
                                <p className="wf-price">$164</p>
                            </a>

                            <a href="#shop" className="cat-tile">
                                <img src={require("../Assets/img11.png")} />
                                <p className="wf-category">MEN · OUTERWEAR</p>
                                <h3 className="wf-product-name">Field Waxed Jacket</h3>
                                <p className="wf-price">$228</p>
                            </a>

                        </div>
                    </div>

                </section>
            </main>

        
        
        </>
    )
}  

export default Accessories;