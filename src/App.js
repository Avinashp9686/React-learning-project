
// import './App.css';
// //import About from './components/About';
// import Navbar from './components/Navbar';
//  import TextForm from './components/TextForm';
// import React, {useState} from 'react'

// function App() {
//   const [Mode, setMode] = useState('light');

//   const toggleMode = ()=>{
//     if(Mode==='light'){
//       setMode('dark');
//       document.body.style.backgroundColor = 'black';
//     }
//     else{
//       setMode('light');
//       document.body.style.backgroundColor = 'white';
//     }
//   }
//   return (
//     <>
// <Navbar title="TextUtils" aboutText="About Us" mode={Mode} toggleMode = {toggleMode} />
// <div className="container">
//   <TextForm heading="Enter the text to analyze" mode={Mode} className="my-3" />
//   {/* <About/> */}
//   </div>
//     </>
//   );
// }

// export default App;
import './App.css';
// import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import React, { useState } from 'react';

function App() {
  const [mode, setMode] = useState('light'); // lowercase 'mode'
  const [alert, setAlert] = useState(null);

  const showAlert =  (message, type) => {
    setAlert({
      msg:message,
      type:type
    })
    setTimeout(() =>{
      setAlert(null);
    },3000)
  }

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#121212';
      showAlert("Dark mode has been enabled", "success");
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("light mode has been enabled", "success");
    }
  };

  return (
    <>
      <Navbar title="TextUtils" aboutText="About Us" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert } />
      <div className="container my-3">
        <TextForm heading="Enter the text to analyze" showAlert={showAlert} mode={mode} />
      </div>
    </>
  );
}

export default App;
