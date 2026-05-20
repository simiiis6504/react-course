import './App.css'
import Message from './exercises/greeting.jsx'
import ToggleButton from './exercises/toggle.jsx';
import NameForm from './exercises/showInput.jsx';
import TitleUpdater from './exercises/TitleUpdater.jsx';

import CustomCounter from './exercises2/customCounter.jsx';
import FocusInput from './exercises2/Focus.jsx';
import { ThemeProvider } from "./ThemeContext";
import ThemeDisplay from "./ThemeDisplay";
import useTimer from './exercises2/useTimer.js';

import Parent from './exercises3/Components.jsx';
import LogStatus from './exercises3/Loggedin.jsx';
import NumberPass from './exercises3/numberPass.jsx';

import Box from './exercises3/Box.jsx';

import LoginForm from './exercises4/LoginForm.jsx';
import UncontrolledForm from './exercises4/UncontrolledForm.jsx';


const greeting = "Welcome to React Basics Course!";

function App() {
  const time = useTimer();
  const userName = "Simona"; 

  return (
    <>
      <div>
        {greeting}
      </div>
      <Message name="Simona" />

      <ToggleButton />

      <NameForm />

      <TitleUpdater />

      <CustomCounter />

      <FocusInput />

      <ThemeProvider>
        <ThemeDisplay />
      </ThemeProvider>

        <div>
            <h1>Current Time</h1>
            <p>{time}</p>
        </div>

     <div className="app-container">
      <h1>App</h1>
      {}
      <Parent name={userName} />
    </div>

    <LogStatus />
    <NumberPass />

    <Box label="CSS module inline" value="Box test" color ="#2a37aa" />

    <LoginForm />

    <UncontrolledForm />
    </>

    
  )
}

export default App