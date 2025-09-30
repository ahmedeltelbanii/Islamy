import './NavBar.css';
import icon from "../../assets/icons/favicon.ico";
import usa from '../../assets/icons/usa.png';
import egypt from '../../assets//icons/egypt.png';
import { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { changeLang } from '../../store/actions/LanguageAction';
import { changeTheme } from '../../store/actions/ThemeAction';
import { Link } from 'react-router-dom';

function NavBar()
{
    // Read Data From Redux
    let lang = useSelector((state)=>{
        return state.language.lang;
    })
    let theme = useSelector((state)=>{
        return state.theme.theme;
    })

    let dispatch = useDispatch();

    // Execute This Function On Page Reload
    useEffect(()=>{
        // Set Language Of The Application To The Value Of lang Item Inside The Local Storage Or The Value Of The lang State
        window.localStorage.getItem("lang") === null ? changeLanguage(lang) : changeLanguage(window.localStorage.getItem("lang"));
        // Set Theme Of The Application To The Value Of theme Item Inside The Local Storage Or The Value Of The theme State
        window.localStorage.getItem("theme") === null ? changeMode(theme) : changeMode(window.localStorage.getItem("theme"));
    },[])

    // Change Mode Function
    function changeMode(selectedMode)
    {
        document.documentElement.setAttribute("data-bs-theme",selectedMode);
        dispatch(changeTheme(selectedMode));
        window.localStorage.setItem("theme",selectedMode);
    }

    // Change Language Function
    function changeLanguage(selectedLang)
    {
        document.documentElement.setAttribute("lang", selectedLang);
        dispatch(changeLang(selectedLang));
        window.localStorage.setItem("lang",selectedLang);
    }

    // JSX
    return (
        <>
            {/* NavBar Structure */}
            <div className="navbar px-4">
                {/* NavBar Brand Structure */}
                <div className="navbar-brand">
                    <a href="/" className="text-decoration-none">
                        <img src={icon} width={"24px"} className="align-text-bottom"/>
                        <span className={lang === "en" ? 'ps-2' : 'pe-2'}>
                            {lang === "en" ? "Islamy" : "اسلامي"}
                        </span>
                    </a>
                </div>
                {/* NavBar Nav Structure */}
                <div className='nav'>
                    <div className='nav-item'>
                        <Link to={'/azkar'} className='nav-link'>{lang === "en" ? 'Azkar' : 'أذكار'}</Link>
                    </div>
                    <div className='nav-item'>
                        <Link to={'/prayer-times'} className='nav-link'>{lang === "en" ? 'Prayer Times' : 'مواقيت الصلاة'}</Link>
                    </div>
                </div>
                {/* NavBar Settings Structure */}
                <div className={`navbar-settings ${lang === "en" ? 'ms-auto' : 'me-auto'}`}>
                    {/* Settings Dropdown Menu */}
                    <div className='dropdown'>
                        {/* Settings Button */}
                        <button className="p-0 bg-transparent border-0 ms-2" data-bs-toggle="dropdown" data-bs-auto-close="outside">
                            <i className="material-icons align-bottom">settings</i>
                        </button>
                        {/* Settings Dropdown Menu */}
                        <div className='dropdown-menu settings-dropdown-menu' style={{width:"200px"}}>
                            {/* Header */}
                            <div>
                                <h6 className='p-1 text-center'>
                                    {lang === "en" ? "Settings" : "الاعدادات"}
                                </h6>
                            </div>
                            {/* Dropdown Divider */}
                            <div>
                                <div className='dropdown-divider'></div>
                            </div>
                            {/* Appearance Dropdown Menu */}
                            <div className={lang === "en" ? 'dropdown dropstart' :'dropdown dropend'}>
                                {/* Appearance Button */}
                                <button className='dropdown-item d-flex justify-content-between py-2' data-bs-toggle="dropdown">
                                    <div>
                                        <i className='material-icons'>nightlight</i>
                                        <span className={`align-top ${lang === "en" ? "ms-2" : "me-2"}`}>
                                            {lang === "en" ? "Appearance" : "المظهر"}
                                        </span>
                                    </div>
                                    <i className='material-icons float-end'>
                                        {lang === "en" ? "chevron_right" : "chevron_left"}
                                    </i>
                                </button>
                                {/* Appearance Dropdown Menu */}
                                <div className='dropdown-menu'>
                                    {/* Header */}
                                    <div>
                                        <h6 className='p-1 text-center'>
                                            {lang === "en" ? "Appearance" : "المظهر"}
                                        </h6>
                                    </div>
                                    {/* Dropdown Divider */}
                                    <div>
                                        <div className='dropdown-divider'></div>
                                    </div>
                                    {/* Dark Mode Button */}
                                    <div>
                                        <button className='dropdown-item d-flex py-2' onClick={()=>{changeMode("dark")}}>
                                            <i className='material-icons'>dark_mode</i>
                                            <span className={`align-top ${lang === "en" ? "ms-2" : "me-2"}`}>
                                                {lang === "en" ? "Dark Mode" : "مظهر داكن"}
                                            </span>
                                        </button>
                                    </div>
                                    {/* Light Mode Button */}
                                    <div>
                                        <button className='dropdown-item d-flex py-2' onClick={()=>{changeMode("light")}}>
                                            <i className='material-icons'>light_mode</i>
                                            <span className={`align-top ${lang === "en" ? "ms-2" : "me-2"}`}>
                                                {lang === "en" ? "Light Mode" : "مظهر فاتح"}
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            {/* Language Dropdown Menu */}
                            <div className={lang === "en" ? 'dropdown dropstart' :'dropdown dropend'}>
                                {/* Language Button */}
                                <button className='dropdown-item d-flex justify-content-between py-2' data-bs-toggle="dropdown">
                                    <div>
                                        <i className='material-icons'>language</i>
                                        <span className={`align-top ${lang === "en" ? "ms-2" : "me-2"}`}>
                                            {lang === "en" ? "Language" : "اللغة"}
                                        </span>
                                    </div>
                                    <i className='material-icons float-end'>
                                        {lang === "en" ? "chevron_right" : "chevron_left"}
                                    </i>
                                </button>
                                {/* Language Dropdown Menu */}
                                <div className='dropdown-menu'>
                                    {/* Header */}
                                    <div>
                                        <h6 className='p-1 text-center'>
                                            {lang === "en" ? "Language" : "اللغة"}
                                        </h6>
                                    </div>
                                    {/* Dropdown Divider */}
                                    <div>
                                        <div className='dropdown-divider'></div>
                                    </div>
                                    {/* English Button */}
                                    <div>
                                        <button className='dropdown-item d-flex py-2' onClick={()=>{changeLanguage("en")}}>
                                            <img src={usa} className='align-text-bottom'/>
                                            <span className={`align-top ${lang === "en" ? "ms-2" : "me-2"}`}>
                                                {lang === "en" ? "English (US)" : "الانجليزية (الولايات المتحدة)"}
                                            </span>
                                        </button>
                                    </div>
                                    {/* Arabic Button */}
                                    <div>
                                        <button className='dropdown-item d-flex py-2' onClick={()=>{changeLanguage("ar")}}>
                                            <img src={egypt} className='align-text-bottom'/>
                                            <span className={`align-top ${lang === "en" ? "ms-2" : "me-2"}`}>
                                                {lang === "en" ? "Arabic (EG)" : "العربية (مصر)"}
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default NavBar;