


function Header(){
    return(
        <>
        <header className="header">
            <div className="logo">
                <img src="/images/logo2.jpg" alt="logo" width="120" />
            </div>

            <div className="navlink">
                <a href="">MENU</a>
                <a href="">LOCATION</a>
                <a href="">ABOUT</a>
                <a href="">CONTECT</a>
            </div>
            <div className="login">
                <button className="btn_login">Login</button>
            </div>
        </header>
        </>
    )
}

export default Header;