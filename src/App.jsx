import { useState, useEffect } from "react";
import { MyRouter } from "@/routers/routes";
import { BrowserRouter } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { useThemeLocalStorage } from "@/hooks/Storage"

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [ theme, setTheme ] = useThemeLocalStorage()
  
  const changeTheme = () => {
    setTheme(theme => (theme === 'dark' ? 'light' : 'dark'));
  };
  
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="bg-(--background) text-(--text) transition-colors duration-300 h-screen relative overflow-hidden">
    
        <div className={`fixed top-0 left-0 h-screen z-50 transition-all duration-300 will-change-[width]
          ${sidebarOpen ? "w-64" : "w-20"}
          ${isMobile 
            ? (sidebarOpen ? "translate-x-0" : "-translate-x-full") 
            : "translate-x-0"
          }`}
        >  
          <Sidebar 
            sidebarOpen={sidebarOpen} 
            setSidebarOpen={setSidebarOpen} 
            changeTheme={changeTheme} 
            theme={theme}
          />
        </div>
      
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setSidebarOpen(false)}></div>
        )}

        <main className={`h-screen w-full overflow-y-auto transition-all duration-300 ${!isMobile && "pl-20" }`}>
          <MyRouter />
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;