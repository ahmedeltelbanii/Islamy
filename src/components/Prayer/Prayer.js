import './Prayer.css';
import { useSelector } from 'react-redux';

function Prayer(props)
{
    // Read Data From Redux
    let lang = useSelector((state)=>{
        return state.language.lang;
    })
    
    // JSX
    return (
        <>
            {/* Prayer Structure */}
            <div className={`prayer col-sm-5 col-lg-2 p-3 rounded-4 d-flex flex-column align-items-center justify-content-center ${props.upcoming ? 'upcoming-prayer' : ''}`}>
                {props.upcoming&&
                <h6 style={{fontSize:"11px"}}>
                    {lang === "en" ? "Upcoming Prayer" : "الصلاة القادمة"}
                </h6>
                }
                <div className='prayer-data d-flex align-items-center'>
                    <img className='prayer-icon' src={props.icon} style={{width:"32px"}}/>
                    <span className={`prayer-name fw-bold ${lang === "en" ? 'ms-1' : 'me-1'}`}>{props.name}</span>
                </div>
                <span className='prayer-time fs-2 fw-light'>{props.time}</span>
            </div>
        </>
    )
}

export default Prayer;