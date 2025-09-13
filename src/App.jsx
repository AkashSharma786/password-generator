import { useState, useRef } from 'react'
import { FaClipboardList } from "react-icons/fa";
import { MdTaskAlt } from "react-icons/md";


function App() {
const [ copySuccess, setCopySuccess ] = useState(<FaClipboardList />);
const [ length, setLength ] = useState(8);
const [ includeNumbers, setIncludeNumbers ] = useState(false);
const [ includeSymbols, setIncludeSymbols ] = useState(false);
const [ password, setPassword ] = useState("");
const textAreaRef = useRef(null);

function generatePassword() {
  let charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (includeNumbers) {
    charset += "0123456789";
  }
  if (includeSymbols) {
    charset += "!@#$%^&*_.-";
  }
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset[randomIndex];
  }
  setPassword(password);
  console.log(password);
  setCopySuccess(<FaClipboardList />);
  return password;
}

function copyToClipboard() {
  navigator.clipboard.writeText(password);
  textAreaRef.current.select();
  setCopySuccess(<MdTaskAlt />);
}
  return (

      <div className="flex 
                      
                    bg-white/15
                      w-1/2 min-w-[325px] 
                         
                      
                        
                      flex-col   
                      rounded-lg 
                      shadow-lg
                      gap-4
                      p-4
                      items-center
                     
                      ">
        <h1>Password Generator</h1>
        <div className='flex  
                        w-3/4  
                        justify-center 
                      bg-white 
                        rounded  '>
          <input  type="text" 
                  className='w-11/12'
                  value={password} readOnly
                  ref={textAreaRef}
                  />
          <button className='w-1/12 
                          
                          justify-center
                          items-center
                          
                          bg-gray-500
                          text-white 
                          px-1
                          '
          onClick={copyToClipboard}
                          >{copySuccess}</button>
        </div>
        <div className='flex  w-3/4 gap-2'>
            <input type="range" 
                    className='border-none
                               focus:border-none 
                               w-3/4'
                    min="8"
                    max="20"
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
            />
            <label  className='w-1/4'>{length}</label>

        </div>
        <div className='flex  gap-4 justify-center'>
          <input type="checkbox" 
          checked={includeNumbers}
          onChange={(e) => setIncludeNumbers(e.target.checked)}
          />
            <label>Numbers</label>

          <input type="checkbox" 
          checked={includeSymbols}
          onChange={(e) => setIncludeSymbols(e.target.checked)}
          />
          <label>Symbols</label>
        </div>

            
        
        <button className='w-1/2 
                          bg-blue-500 
                          text-white 
                          rounded 
                          px-4 
                          py-2'
                onClick={() => generatePassword()}>Generate Password</button>

      </div>
    
  )
}

export default App
