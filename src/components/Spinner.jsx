import BrewpizeLogo from "../assets/BrewpizeLogo.png";


function Spinner() {
  return (
    <div className="brewpize-loader">
      <div className="brewpize-loader__logo">
        <img src={BrewpizeLogo} alt="Brewpize" />
      </div>

      <div className="brewpize-loader__track">
        <span></span>
      </div>

      <p>Loading Brewpize...</p>
    </div>
  );
}

export default Spinner;
