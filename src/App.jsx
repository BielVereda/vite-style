import React from "react";
// import ButtonCss from "./components/ButtonCss";
import ButtonModule from "./components/ButtonModule";
// import BoasVindas from "./components/BoasVindas";
import ButtonStyled from "./components/ButtonStyled";

export default function App(){
  return (
  <React.Fragment>
    {/* 
    <ButtonCss
      bgColor="#0000ff"
      label="Button CSS" />
    */}

    {/* 
    <ButtonModule
      text="Button Module"
      highlight
    /> 
    */}

    <ButtonStyled
      text="Button Styled"
      secondary
      large
    />
    
  </React.Fragment>
  );
}