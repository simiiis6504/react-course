import { useState, useRef } from "react";

const FocusInput = () => {
  
    const [inputValue, setInputValue] = useState("");
    const inputRef = useRef(null);

    const handleTyping = (e) => {
        setInputValue(e.target.value);
    };

    const handleFocus = () => {
        inputRef.current.focus();
    };

    return (
        <div>
            <input
                ref={inputRef}
                type="text"
                placeholder="Type something..."
                value={inputValue}
                onChange={handleTyping}
            />
            <button onClick={handleFocus}>Focus Input</button>
        </div>
    );
}

export default FocusInput;