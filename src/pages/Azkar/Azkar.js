import "./Azkar.css";
import axios from "axios";
import Zikr from "../../components/Zikr/Zikr";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {changeEveningAzkar,changeMorningAzkar,changeSleepingAzkar,changeWakingupAzkar} from "../../store/actions/AzkarActions";

function Azkar(props) {

    // Read Data From Redux
    let morningAzkar = useSelector((state) => {
        return state.azkar.morningAzkar;
    });
    let eveningAzkar = useSelector((state) => {
        return state.azkar.eveningAzkar;
    });
    let wakingupAzkar = useSelector((state) => {
        return state.azkar.wakingupAzkar;
    });
    let sleepingAzkar = useSelector((state) => {
        return state.azkar.sleepingAzkar;
    });

    let dispatch = useDispatch();

    // Execute This Function On props.type Update
    useEffect(() => {
        // Get Azkar
        getAzkar();
        // Change The Title Of The Document
        document.title = props.type === "فضل الذكر" ? "أذكار" : props.type;
    }, [props.type]);

    // Get Akar Function
    function getAzkar() {
        // Get Azkar From azkar.json
        axios.get(`http://localhost:3000/${props.type}`)
        // Execute This Function If Request Sent Successfully
        .then((response) => {
            switch (props.type) {
                case "أذكار الصباح":
                    dispatch(changeMorningAzkar(response.data));
                    break;
                case "أذكار المساء":
                    dispatch(changeEveningAzkar(response.data));
                    break;
                case "أذكار الاستيقاظ":
                    dispatch(changeWakingupAzkar(response.data));
                    break;
                case "أذكار النوم":
                    dispatch(changeSleepingAzkar(response.data));
                    break;
            }
        })
        // Execute This Function If Request Failed
        .catch(() => {
            console.log("Error");
        });
    }

    // Show Zikr Function
    function showZikr() {
        switch (props.type) {
            case "فضل الذكر":
                return (
                <>
                    <div className="zikr-fadl fs-3 p-3">
                        <p>إنَّ من أفضل الأعمال الصالحة اليسيرة التي تقرب المسلم إلى ربه جل وعلا الذكرُ</p>
                        <p className="text-danger my-4">آيات وأحاديث في فضل الذكر والدعاء والحث عليها</p>
                        <p>ورد في فضل الذكر والدعاء والحث عليها آيات كثيرة، وأحاديث صحيحة عن رسول الله صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، نذكر ما تيسر منها</p>
                        <p><span className="text-danger">قال تعالى :</span> "وَلَذِكْرُ اللَّهِ أَكْبَرُ".</p>
                        <p><span className="text-danger">قال تعالى :</span> "وَسَبِّحُوهُ بُكْرَةً وَأَصِيلًا".</p>
                        <p><span className="text-danger">قال تعالى :</span> "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلا تَكْفُرُونِ"</p>
                        <p><span className="text-danger">قال تعالى :</span> "يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْراً كَثِيراً".</p>
                        <p><span className="text-danger">قال تعالى :</span> "وَالذَّاكِرِينَ اللَّهَ كَثِيراً وَالذَّاكِرَاتِ أَعَدَّ اللَّهُ لَهُمْ مَغْفِرَةً وَأَجْراً عَظِيماً"</p>
                        <p><span className="text-danger">قال تعالى :</span> "مثل الذي يذكر ربه و الذي لا يذكر ربه مثل الحي و الميت".</p>
                        <p className="mt-5"><span className="text-danger">و قال رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ:</span> "ألا أنبئكم بخير أعمالكم و أزكاها عند مليككم و أرفعها في درجاتكم و خير لكم من أنفاق الذهب و الورق و خير لكم من أن تلقوا عدوكم فتضربوا أعناقهم و يضربوا أعناقكم؟ " قالو بلى . قال : (ذكر الله تعالى).</p>
                        <p><span className="text-danger">و قال رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ:</span> "يقول الله تعالى : أنا عند ظن عبدي بي , و أنا معه إذا ذكرني , فان ذكرني في نفسه ذكرته في نفسي و ان ذكرني في ملأ ذكرته في ملأ خير منهم , و ان تقرب إلي شبرا تقربت اليه ذراعا و ان تقرب إلى ذراعا تقربت اليه باعا و ان اتاني يمشي أتيته هرولة.</p>
                        <p><span className="text-danger">و قال رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ:</span> "من قعد مقعدا لم يذكر الله فيه كانت عليه من الله تره , و من أضطجع مضجعا لم يذكر فيه الله كانت عليه ترة"</p>
                        <p><span className="text-danger">و قال رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ:</span> "ما من قوم يقومون من مجلس لا يذكرون الله فيه الا قاموا عن مثل جيفة حمار و كان لهم حسره".</p>
                    </div>
                </>
                );
            case "أذكار الصباح":
                return (
                <>
                    {morningAzkar.map((zikr, index) => {
                    return (
                        <Zikr
                        key={index}
                        category={zikr.category}
                        content={zikr.content}
                        description={zikr.description}
                        count={zikr.count}
                        />
                    );
                    })}
                </>
                );
            case "أذكار المساء":
                return (
                <>
                    {eveningAzkar.map((zikr, index) => {
                    return (
                        <Zikr
                        key={index}
                        category={zikr.category}
                        content={zikr.content}
                        description={zikr.description}
                        count={zikr.count}
                        />
                    );
                    })}
                </>
                );
            case "أذكار الاستيقاظ":
                return (
                <>
                    {wakingupAzkar.map((zikr, index) => {
                    return (
                        <Zikr
                        key={index}
                        category={zikr.category}
                        content={zikr.content}
                        description={zikr.description}
                        count={zikr.count}
                        />
                    );
                    })}
                </>
                );
            case "أذكار النوم":
                return (
                <>
                    {sleepingAzkar.map((zikr, index) => {
                    return (
                        <Zikr
                        key={index}
                        category={zikr.category}
                        content={zikr.content}
                        description={zikr.description}
                        count={zikr.count}
                        />
                    );
                    })}
                </>
                );
        }
    }

    // JSX
    return (
        <>
        {/* Azkar Structure */}
        <div className="azkar container">
            {/* Azkar Types Structure */}
            <div className="azkar-types d-flex p-2 my-2">
                <Link to="/azkar/أذكار-الصباح" className="btn btn-warning p-3 m-2">أذكار الصباح</Link>
                <Link to="/azkar/أذكار-المساء" className="btn btn-warning p-3 m-2">أذكار المساء</Link>
                <Link to="/azkar/أذكار-الاستيقاظ" className="btn btn-warning p-3 m-2">أذكار الاستيقاظ</Link>
                <Link to="/azkar/أذكار-النوم" className="btn btn-warning p-3 m-2">أذكار النوم</Link>
            </div>
            {/* Azkar Data Structure */}
            <div className="azkar-data">
                {/* Zikr Type Structure */}
                <h4 className="zikr-type p-3 mb-0 text-center text-bg-primary">{props.type}</h4>
                {/* Zikr Data Structure */}
                {showZikr()}
            </div>
        </div>
        </>
    );
}

export default Azkar;
