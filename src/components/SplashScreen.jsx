import "./SplashScreen.css";
import logo from "../assets/logo.png"

function SplashScreen() {
  return (
    <div className="splash-screen">

      <div className="splash-content">

        
        

        <img
                    src={logo}
                    alt="Marvelous logo"
                    className="logoo"
                  />
        <div className="splash-signature">
          Marvellous Gimba
        </div>

        
        <div className="splash-title">
          SOFTWARE ENGINEER
        </div>

        
        <div className="splash-line"></div>
           
      </div>

    </div>
  );
}

export default SplashScreen;