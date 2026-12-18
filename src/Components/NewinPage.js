import { Link } from 'react-router-dom';
function NewinPage() {
    return (
        <>

            <main>
                <section className="section-categories">
                    <div className="container">
                        <div className="section-head">
                            <div>
                                <span className="p-head"> shop by category</span>
                                <h2 className="head-title">Find Your Edit</h2>
                            </div>
                            <a href="#shop" className="new-in"> ALL products →  </a>
                           
                            <div className="cat-grid">

                                <a href="#shop" className="cat-tile">
                                    <img src={require("../Assets/img2.png")} />
                                    <div className="cat-lable">
                                        <h3>Women</h3>
                                        <span className="count">142 Pieces</span>
                                    </div>
                                </a>

                                <a href="#shop" className="cat-tile">
                                    <img src={require("../Assets/img3.png")} />
                                    <div className="cat-lable">
                                        <h3>Men</h3>
                                        <span className="count">98 Pieces</span>
                                    </div>
                                </a>

                                <a href="#shop" className="cat-tile">
                                    <img src={require("../Assets/img6.png")} />
                                    <div className="cat-lable">
                                        <h3>Accessories</h3>
                                        <span className="count">64 Pieces</span>
                                    </div>
                                </a>

                                <a href="#shop" className="cat-tile">
                                    <img src={require("../Assets/img7.png")} />
                                    <div className="cat-lable">
                                        <h3>Shoes</h3>
                                        <span className="count">47 Pieces</span>
                                    </div>
                                </a>

                            </div>










                             <div className="cat-grid">

                                <a href="#shop" className="cat-tile">
                                    <img src={require("../Assets/img12.png")} />
                                    <div className="cat-lable">
                                        <h3>Accessories · Bags</h3>
                                        <span className="p">Luna Leather Tote</span>
                                    </div>
                                </a>

                                <a href="#shop" className="cat-tile">
                                    <img src={require("../Assets/img13.png")} />
                                
                                 <div className="cat-lable">
                                        <h3>Shoes · Boots</h3>
                                        <span className="P">Rhodes Chelsea Boots</span>
                                    </div>
                                 </a>    

                                <a href="#shop" className="cat-tile">
                                    <img src={require("../Assets/img14.png")} />
                                    <div className="cat-lable">
                                        <h3>Women · Knitwear</h3>
                                        <span className="P">Astrid Ribbed Knit</span>
                                    </div>
                                </a>

                                <a href="#shop" className="cat-tile">
                                    <img src={require("../Assets/img15.png")} />
                                    <div className="cat-lable">
                                        <h3>Men · Shirts</h3>
                                        <span className="P">Sutton Oxford Shirt</span>
                                    </div>
                                </a>

                            </div>
                        </div>
                    </div>





                 <Link to="/Womenpage"></Link>



                </section>


                

            </main>
        </>
    )
}

export default NewinPage;
