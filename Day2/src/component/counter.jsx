import { useState } from "react";

export default function Counter() {
    const [cnt,setCnt] = useState(0);

    const handleIncrement = () => {
        setCnt(prevCnt => prevCnt + 1);
    }
    const handleDecrement = () => {
        setCnt(prevCnt => prevCnt - 1);
    }
    return(
        <div className="container">
            <h1 style={{ fontSize: "80px" }}>Counter</h1>
            <h2 style={{fontSize:"50px"}}>{cnt}</h2>
            <div className="buttonGroup">
                <button onClick={handleIncrement}>+</button>
            <button onClick={handleDecrement}>-</button>
            </div>
        </div>
    );
}