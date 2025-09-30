import './Zikr.css';
import { useEffect, useState } from 'react';

function Zikr(props)
{
    // States
    let [count , setCount] = useState(props.count);

    // Execute This Function On props.category Update
    useEffect(()=>{
        setCount(props.count);
    },[props.category])

    // Read Zikr Function
    function readZikr()
    {
        // Check If Not Ending Reading The Zikr
        if(count != 0)
        {
            // Decrement Counter Of Zikr By 1
            setCount((count-1).toString());
        }
    }

    // Reset Counter Of Zikr Function
    function resetCount(e)
    {
        // Stop Event Of Read Zikr
        e.stopPropagation();
        // Reset Counter Of Zikr To Count of Zikr
        setCount(props.count);
    }

    // JSX
    return(
        <>
            {/* Zikr Structure */}
            <div className='zikr p-3 d-flex justify-content-end border-bottom'>
                {/* Zikr Data Structure */}
                <div className='zikr-data fs-3'>
                    <p>{props.content}</p>
                    <p className='text-danger'>{props.description}</p>
                </div>
                {/* Zikr Counter Structure */}
                <div className={`zikr-count btn ${count == 0 ? 'btn-danger' : 'btn-success'} fs-1 ms-4 d-flex flex-column justify-content-between position-relative`} onClick={readZikr}>
                    <span>{count.length === 1 ? `0${count}` : count}</span>
                    <span className='opacity-25 align-self-end'>{props.count}</span>
                    <span className='reset-btn position-absolute opacity-50 text-white' title='reset counter' onClick={resetCount}>
                        <i className='material-icons'>replay</i>
                    </span>
                </div>
            </div>
        </>
    )
}

export default Zikr;