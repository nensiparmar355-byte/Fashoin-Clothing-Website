import { Link } from 'react-router-dom';
function Home() {
    return (
        <>
            <div className="main-section">
                <div class="container">

                    <span>Autumn / Winter Collection</span>
                    <div class="flex">
                        <h1>Dressed for the </h1>  <br></br>
                        <h2>cold-weather </h2> <br></br>
                        <h1>season</h1>
                        <p class="p-tag">Considered wardrobe staples in natural wool, silk and <br></br>
                            leather — cut to last well beyond a single winter. Made in <br></br>
                            limited runs, never restocked twice.</p>
                    </div>

                    <div class="button-box">
                        <button class="shop-btn">Shop the collection</button>
                        <a href="#" class="lookbook">VIEW LOOKBOOK → </a>
                    </div>


                    <div class="image-block">
                        <div className="hero-visual">
                            <img src={require("../Assets/img1.png")} />

                        </div>
                    </div>

                    <div className="hero-tag">
                        <div>
                             <div className="p-name">The Marlowe Wool Coat</div>
                             <div className="p-price">$248</div>
                        </div>
                    </div>


                    

<Link to="NewinPage"></Link>

                </div>

            </div>



        </>
    )
}

export default Home;