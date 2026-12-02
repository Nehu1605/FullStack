import { useState } from 'react'
export default function Button() {
    
  const [count, setCount] = useState(0)

  const handleButtonClick = () => setCount((count) => count + 1);
    return (
        <>
            <button
                type="button"
                className="counter"
                onClick={handleButtonClick}
            >
                Count is {count}            
            </button>
        </>
    );
}
export function MyButton() {
    return (
        <>
            <button style={{ backgroundColor: 'blue', color: 'white' }}>
                My Button
            </button>
        </>
    );
}
export function MyButton1() {
    return (
        <>
            <button style={{ backgroundColor: 'blue', color: 'white' }}>
                My Button
            </button>
        </>
    );
}