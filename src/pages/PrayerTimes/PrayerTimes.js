import './PrayerTimes.css';
import sunrise from '../../assets/icons/sunrise.png';
import sun from '../../assets/icons/sun.png';
import afternoon from '../../assets/icons/afternoon.png';
import sunset from '../../assets/icons/sunset.png';
import night from '../../assets/icons/night.png';
import axios from 'axios';
import Prayer from '../../components/Prayer/Prayer';
import { useSelector } from 'react-redux';
import { useEffect, useRef, useState } from 'react';

function PrayerTimes()
{
    // Refs
    let inputRef = useRef();
    let noMatchRef = useRef();

    // States
    let [city , setCity] = useState("");
    let [gregorianDate , setGregorianDate] = useState("");
    let [hijriDate , setHijriDate] = useState("");
    let [currentTime , setCurrentTime] = useState("");
    let [fajr , setFajr] = useState("");
    let [dhuhr , setDhuhr] = useState("");
    let [asr , setAsr] = useState("");
    let [maghrib , setMaghrib] = useState("");
    let [isha , setIsha] = useState("");
    let [upcomingPrayer , setUpcomingPrayer] = useState("");

    let lang = useSelector((state)=>{
        return state.language.lang;
    })

    // constants
    const prayerIcons = [sunrise,sun,afternoon,sunset,night];
    const prayerNames = [
        {
            en:"Fajr",
            ar:"الفجر"
        },
        {
            en:"Dhuhr",
            ar:"الظهر"
        },
        {
            en:"Asr",
            ar:"العصر"
        },
        {
            en:"Maghrib",
            ar:"المغرب"
        },
        {
            en:"Isha",
            ar:"العشاء"
        },
    ]
    const prayerTimings = [fajr,dhuhr,asr,maghrib,isha];

    // Execute This Function On Page Reload
    useEffect(()=>{
        // Change The Title Of The Document
        document.title = "مواقيت الصلاة";
        // Get Prayer Times In Cairo
        getPrayerTimes("cairo");
    },[])

    // Execute This Function On Update Of City State
    useEffect(()=>{
        getCurrentTime();
    },[city])

    // Execute This Function On Update Of Current Time State
    useEffect(()=>{
        getUpcomingPrayer();
    },[currentTime])


    // Get Prayer Times Function
    function getPrayerTimes(inputCity)
    {
        // Check If Input Field Is Not Empty
        if(inputCity !== "")
        {
            // Get Prayer Times Data For The Selected City Using This API
            axios.get(`https://api.aladhan.com/v1/timingsByCity?city=${inputCity}&country=`)
            // Execute This Function If Request Sent Successfully
            .then((response)=>{
                // Get Time Zone
                setCity(response.data.data.meta.timezone);
                // Get Gregorian Date
                setGregorianDate(`${response.data.data.date.gregorian.day} ${response.data.data.date.gregorian.month.en} ${response.data.data.date.gregorian.year}`);
                // Get Hijri Date
                setHijriDate(`${response.data.data.date.hijri.day} ${response.data.data.date.hijri.month.en} ${response.data.data.date.hijri.year}`);
                // Get Fajr Prayer Time
                setFajr(response.data.data.timings.Fajr);
                // Get Dhuhr Prayer Time
                setDhuhr(response.data.data.timings.Dhuhr);
                // Get Asr Prayer Time
                setAsr(response.data.data.timings.Asr);
                // Get Maghrib Prayer Time
                setMaghrib(response.data.data.timings.Maghrib);
                // Get Isha Prayer Time
                setIsha(response.data.data.timings.Isha);
                // Empty The Input Field
                inputRef.current.value = "";
                // Hide "No Match Found" Message If Exist
                if(!noMatchRef.current.classList.contains("collapse"))
                {
                    noMatchRef.current.classList.add("collapse");
                }
            })
            // Execute This Function If Request Failed
            .catch(()=>{
                // Show "No Match Found" Message
                noMatchRef.current.classList.remove("collapse");
                // Focus On Input Field
                inputRef.current.focus();
            })
        }
    }

    // Get Current Time Function
    function getCurrentTime()
    {
        // Check If City State Is Not Empty
        if(city !== "")
        {
            // Send Get Request To This API To Get The Current Time For The Selected City
            axios.get(`https://timeapi.io/api/time/current/zone?timeZone=${city}`)
            // Execute This Function If Request Sent Successfully
            .then((response)=>{
                // Get Current Time
                setCurrentTime(response.data.time);
            })
            // Execute This Function If Request Failed
            .catch(()=>{
                console.log("Get Current Time Request Failed");
            })
        }
    }

    // Get Upcoming Prayer Function
    function getUpcomingPrayer()
    {
        // Check If currentTime State Is Not Empty
        if(currentTime !== "")
        {
            // Check If All Prayer Times Less Than The Current Time Which Means That All Prayers Are Passed
            if(prayerTimings.every((prayer)=>{
                return prayer.localeCompare(currentTime) === -1
            }))
            {
                // Set Upcoming Prayer To AlFajr Prayer
                setUpcomingPrayer(prayerTimings[0])
            }
            else
            {
                // Set Upcoming Prayer To The First Prayer That It's Time is More Than The Current Time
                setUpcomingPrayer(prayerTimings.find((prayer)=>{
                    return prayer.localeCompare(currentTime) === 1
                }))
            }
        }
    }

    // Show Prayers Function
    function showPrayers()
    {
        let prayers = [];
        for(let i = 0 ; i < 5 ; i++)
        {
            prayers.push(<Prayer key={i} upcoming={prayerTimings[i] === upcomingPrayer ? true : false} icon={prayerIcons[i]} name={lang === "en" ? prayerNames[i].en : prayerNames[i].ar } time={prayerTimings[i]} />);
        }
        return(
            <>
                {prayers}
            </>
        )
    }

    // JSX
    return (
        <>
            {/* Prayer Times Structure */}
            <div className='prayer-times container pt-4'>
                {/* Prayers Search Structure */}
                <div className="prayers-search" style={{flexGrow : "0.2"}}>
                    <div className='city-input input-group'>
                        <button className={`input-group-text ${lang === "en" ? 'rounded-start-pill' : 'rounded-end-pill'}`} onClick={()=>{getPrayerTimes(inputRef.current.value);}}>
                            <i className='material-icons pe-none'>search</i>
                        </button>
                        <input ref={inputRef} className={`form-control ${lang === "en" ? "rounded-end-pill" : "rounded-start-pill"}`} type='text' placeholder={lang === "en" ? 'Search Your City' : 'ابحث عن المدينة'}/>
                        <div ref={noMatchRef} className='input-group-text text-danger bg-transparent collapse border-0'>
                            <i className={`material-icons ${lang === "en" ? "pe-2" : "ps-2"}`}>sentiment_dissatisfied</i>
                            {lang === "en" ? "No Match Found" : "لم يتم العثور على نتيجة مطابقة"}
                        </div>
                    </div>
                </div>
                {/* Prayers Meta Data Structure */}
                <div className='prayers-meta d-flex flex-column py-4'>
                    <span className='gregorian-date'>{gregorianDate}</span>
                    <span className='hijri-date'>{hijriDate}</span>
                    <span className='city fs-2'>{city}</span>
                </div>
                {/* Prayers Structure */}
                <div className='prayers row row-gap-4 justify-content-between'>
                    {showPrayers()}
                </div>
            </div>
        </>
    )
}

export default PrayerTimes;