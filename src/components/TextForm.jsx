import React, { useState } from "react";

export default function TextForm(props) {
  const [isBold, setIsBold] = useState(false);
  // 1. Italic ke liye naya state
  const [isItalic, setIsItalic] = useState(false); 
  const [isUnderline, setIsUnderline] = useState(false); 

  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
  };

  const handleLoClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
  };

  const handleClearClick = () => {
    let newText = "";
    setText(newText);
    setIsBold(false);      // Clear hone par styles bhi reset kar sakte hain
    setIsItalic(false);
    setIsUnderline(false);
  };

  const handleBoldClick = () => {
    setIsBold(!isBold);
  };

  // 2. Italic Click Logic
  const handleItalicClick = () => {
    setIsItalic(!isItalic);
  };

  const handleUnderlineClick = () => {
    setIsUnderline(!isUnderline);
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const handleCopy =() =>{
    var text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
  }

  const handleExtraSpaces =()=>{
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "))
  }
  const [text, setText] = useState('');

  return (
    <>
      <div className="container" style={{ 
                color:props.mode==='dark'?'white':'#042743'}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            // 3. Style me italic logic add kiya
            style={{ 
                backgroundColor:props.mode==='light'?'white':'#3d79aaff',
                color:props.mode==='dark'?'white':'#042743',
                fontWeight: isBold ? 'bold' : 'normal',
                fontStyle: isItalic ? 'italic' : 'normal' ,
                textDecoration: isUnderline ? 'underline' : 'none'
            }} 
            id="myBox"
            rows="8"
          ></textarea>
        </div>

        <button className="btn btn-primary mx-1" onClick={handleUpClick}>
          Convert to UPPERCASE
        </button>
        <button className="btn btn-primary mx-1" onClick={handleLoClick}>
          Convert to LOWERCASE
        </button>
        <button className="btn btn-primary mx-1" onClick={handleClearClick}>
          Clear Text
        </button>
        <button className="btn btn-primary mx-1" onClick={handleBoldClick}>
          Bold
        </button>
        {/* Italic Button */}
        <button className="btn btn-primary mx-1" onClick={handleItalicClick}>
          Italic
        </button>
        <button className="btn btn-primary mx-1" onClick={handleUnderlineClick}>
          Underline
        </button>
        <button className="btn btn-primary mx-1" onClick={handleCopy}>
          copy
        </button>
        <button className="btn btn-primary mx-1" onClick={handleExtraSpaces}>
          Remove ExtraSpaces
        </button>
      </div>

      <div className="container my-3" style={{ 
                color:props.mode==='dark'?'white':'#042743'}}>
        <h2>your text summary</h2>
        <p>{text.split(" ").length} words and {text.length} charactres </p>
        <p>{0.008 * text.split(" ").length} </p>
        <h2>Preview</h2>
        {/* Preview me bhi style add karein */}
        <p style={{ 
            fontWeight: isBold ? 'bold' : 'normal',
            fontStyle: isItalic ? 'italic' : 'normal' 
        }}>
            {text.length>0?text:"Enter Something in the textbox above to preview it here"}
        </p>
      </div>
    </>
  );
}