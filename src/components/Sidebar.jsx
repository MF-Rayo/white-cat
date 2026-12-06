import { startTransition } from 'react';
import Logodark from "@/assets/dark.png"
import Logolight from "@/assets/light.png"
import { linksNav } from "@/routers/LinksNav"
import { NavLink } from "react-router-dom"
import { MoonStar, Sun, PanelRightClose, PanelRightOpen } from 'lucide-react';

function CustomLabel({ sidebarOpen, label }){
    return(
        <>
        {!sidebarOpen && (
            <span
                className="pointer-events-none absolute left-full ml-2 z-50
                whitespace-nowrap rounded-r-lg px-3 py-1.5 text-sm font-semibold
                bg-(--card) text-(--text) border border-(--border) border-l-transparent
                opacity-0 -translate-x-1 transition-all duration-150
                group-hover:opacity-100 group-hover:translate-x-0"
            >
                {label}
            </span>
        )}
        </>
    )
}


function CustomNav({ icon, label, to, sidebarOpen, setSidebarOpen }) {
    return (
        <NavLink
            to={to}
            className={({ isActive }) => `group relative flex items-center gap-3 min-h-12 px-4 
                rounded-(--nav-radius) hover:text-(--primary) hover:bg-(--primary)/20 transition-colors
                ${isActive ? "text-(--primary) bg-(--primary)/20" : "text-(--text)"}
                ${!sidebarOpen && "justify-center"}`
            }
            onClick={() => {
                if (sidebarOpen) {
                    startTransition(() => {
                        setSidebarOpen(false);
                    });
                }
            }}
        >
            <div className="shrink-0">{icon}</div>

            {sidebarOpen && (
                <span className="whitespace-nowrap font-semibold">{label}</span>
            )}

            <CustomLabel sidebarOpen={sidebarOpen} label={label}/>
        </NavLink>
    );
}


export function Sidebar({ sidebarOpen, setSidebarOpen, changeTheme, theme }) {

    const logo = theme === "dark" ? Logolight : Logodark;
    const title = "White Cat"

    return (
        <aside className="sticky h-dvh w-full px-2 py-4 flex flex-col gap-8 
            bg-(--card) border-r border-(--border) transition-all duration-300">
    
            <div className={`flex items-center gap-4 ${sidebarOpen ? "justify-start" : "justify-center"}`}>
                <div className="w-10 h-10 shrink-0 flex items-center justify-center relative">
                    <img src={logo} alt="Cat" className="w-full h-full object-contain" />
                </div>

                {sidebarOpen && (
                <h2 className="font-bold text-2xl uppercase whitespace-nowrap overflow-hidden">
                    {title}
                </h2>
                )}
            </div>

            <button className={`absolute top-2 z-50 p-2 rounded-md bg-(--card) 
                border border-(--border) cursor-pointer transition-all duration-300 
                flex items-center justify-center ${sidebarOpen ? "left-65" : "left-16"}`}
                onClick={() => setSidebarOpen(!sidebarOpen)}
            >
                {sidebarOpen ? (
                    <PanelRightOpen size={20} /> 
                ) : (
                    <PanelRightClose size={20} />
                )}
            </button>
            
            <nav className="flex-1">
                {linksNav.linksTop.map(({ icon, label, to }) => (
                    <CustomNav 
                        key={label}
                        icon={icon}
                        label={label}
                        to={to}
                        sidebarOpen={sidebarOpen}
                        setSidebarOpen={setSidebarOpen}
                    />
                ))}
            </nav>

            <div className="flex-col">
                
                {linksNav.linksButton.map(({ icon, label, to }) => (
                    <CustomNav
                        key={label}
                        icon={icon}
                        label={label}
                        to={to}
                        sidebarOpen={sidebarOpen}
                        setSidebarOpen={setSidebarOpen}
                    />
                ))}

                <label className={`group flex relative items-center gap-3 min-h-12 px-4 cursor-pointer ${!sidebarOpen && "justify-center"}`}>
                    <input
                        type="checkbox"
                        checked={theme === "dark"}
                        onChange={changeTheme}
                        className="sr-only peer"
                    />
                    <div className="transition-transform duration-300">
                        {theme === "dark" ? (
                            <MoonStar className="text-indigo-400" />
                        ) : (
                            <Sun className="text-amber-500" />
                        )}
                    </div>
                    {sidebarOpen && (
                        <span className="font-semibold text-(--text) whitespace-nowrap overflow-hidden" >
                            {theme === "dark" ? "Dark Mode" : "Light Mode"}
                        </span>
                    )}
                    <CustomLabel sidebarOpen={sidebarOpen} label={theme === "dark" ? "Dark Mode" : "Light Mode"}/>
                </label>
                
                <div className="h-px bg-(--border)" />

                <NavLink
                    to={linksNav.github[0].to}
                    target="_blank" 
                    className={`group relative flex items-center gap-3 min-h-12 py-2
                        ${sidebarOpen ? "px-4" : "items-center justify-center"}`}
                >
                    <img src={linksNav.github[0].avatar} className="w-7 h-7 rounded-full" alt="Avatar" />
                    {sidebarOpen && <span className="font-semibold">{linksNav.github[0].label}</span>}
                    <CustomLabel sidebarOpen={sidebarOpen} label={linksNav.github[0].label}/>
                </NavLink>
            </div>
        </aside>
    );
}