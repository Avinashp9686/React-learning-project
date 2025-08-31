// import React, {useState} from 'react'

// export default function TextForm(props) {
//     const handleUpClick = ()=>{
//         // console.log("UpperCase was Clicked"); 
//         let newText = text.toUpperCase();
//         setText(newText)
//     }
//     const handleLowClick = ()=>{
//         let newtText2 = text.toLowerCase();
//         setText(newtText2)
//     }
//     const handleOnChange = (event)=>{

//         setText(event.target.value); 
//     }
//     const handleOnClear = ()=>{
//       let eraseText = ' ';
//       setText(eraseText)
//     }
//     const  handleCopy = ()=> {
//       navigator.clipboard.writeText(text);
//       alert("Text is copied to Clipboard");
//     }
//     const [text, setText] = useState("Enter the text here");
//   return (
//     <>
//    <div className='container' style={{color:props.Mode=== 'dark'?'white':'black'}}>
//       <h1>{props.heading}</h1>
// <div className="mb-3">
  
//   <textarea className="form-control" value={text} style={{backgroundColor:props.Mode=== 'dark'?'grey':'white'}} onChange={handleOnChange} id="myBox" rows="9"></textarea>
// </div>
// <button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to UpperCase</button>
// <button className="btn btn-success mx-2" onClick={handleLowClick} onChange={handleOnChange}>Convert to lower case</button>
// <button className="btn btn-success mx-2" onClick={handleOnClear} onChange={handleOnChange}>Clear text</button>
// <button className="btn btn-success mx-2" onClick={handleCopy}>Copy to Clipboard </button>
//    </div> 
//    <div className="container my-3"style={{color:props.Mode=== 'dark'?'white':'black'}} >
//     <h2>Your text summary</h2>
//     <p>{text.split(" ").length} words and {text.length} characters</p>
//     <p>{0.08 * text.split(" ").length } Minutes read</p>
//     <h3>Preview</h3>
//     <p> {text}  </p>
//    </div>
//    </>
//   )
// }
import React, { useState } from 'react';

export default function TextForm(props) {
  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to UpperCase","success");
  };

  const handleLowClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
     props.showAlert("Converted to LowerCase","success");
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const handleOnClear = () => {
    setText('');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    props.showAlert("Copied Successfully","success");
  };

  const [text, setText] = useState('Enter the text here');

  const textColor = props.mode === 'dark' ? 'white' : 'black';
  const bgColor = props.mode === 'dark' ? '#333' : 'white';

  return (
    <>
      <div className="container" style={{ color: textColor }}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            style={{
              backgroundColor: bgColor,
              color: textColor,
              border: '1px solid',
              borderColor: props.mode === 'dark' ? '#aaa' : '#000',
            }}
            onChange={handleOnChange}
            id="myBox"
            rows="9"
          ></textarea>
        </div>
        <button className="btn btn-primary mx-2" onClick={handleUpClick}>
          Convert to UpperCase
        </button>
        <button className="btn btn-success mx-2" onClick={handleLowClick}>
          Convert to LowerCase
        </button>
        <button className="btn btn-danger mx-2" onClick={handleOnClear}>
          Clear Text
        </button>
        <button className="btn btn-warning mx-2" onClick={handleCopy}>
          Copy to Clipboard
        </button>
      </div>

      <div className="container my-3" style={{ color: textColor }}>
        <h2>Your text summary</h2>
        <p>
          {
            text
              .trim()
              .split(/\s+/)
              .filter((word) => word.length > 0).length
          }{' '}
          words and {text.length} characters
        </p>
        <p>
          {0.008 *
            text
              .trim()
              .split(/\s+/)
              .filter((word) => word.length > 0).length}{' '}
          Minutes read
        </p>
        <h3>Preview</h3>
        <p>{text.length > 0 ? text : 'Nothing to preview!'}</p>
      </div>
    </>
  );
}

