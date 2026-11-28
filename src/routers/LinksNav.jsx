import { LayoutDashboard, Earth, Bug, UserGroup, BookOpenText } from 'lucide-react';

export const linksNav = {
    
    linksTop: [
        {
            label: "Dashboard",
            icon:  <LayoutDashboard />,
            to:    "/", 
        },
        {
            label: "Reported IOC",
            icon:  <Earth />,
            to:    "/reported/ioc" ,
        },
        {
            label: "Reported CVE",
            icon:  <Bug />,
            to:    "/reported/cve" ,
        },
        {
            label: "Active Groups",
            icon:  <UserGroup />,
            to:    "/active/groups" ,
        }
    ],
    
    linksButton: [
        {
            label: "Disclaimer",
            icon:  <BookOpenText />,
            to:    "/disclaimer"
        }
    ],

    github: [
        {   
            label:  "GitHub", 
            avatar: "https://avatars.githubusercontent.com/u/236719867?s=400&u=acbc71c795adef40ff4d7b4cd29cc26da19ba58d&v=4",
            to:    "https://github.com/MF-Rayo"
        }
    ]

};