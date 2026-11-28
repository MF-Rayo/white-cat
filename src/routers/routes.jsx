import { Routes, Route } from "react-router-dom"
import { Dashboard } from "@/pages/Dashboard"
import { IocPage } from "@/pages/ReportedIoc"
import { CvePage } from "@/pages/ReportedCve"
import { GroupsPage } from "@/pages/ActiveGroups"
import { DisclaimerPage } from "@/pages/Disclaimer"
import { NotFoundPage } from "@/pages/NotFound"

export function MyRouter () {
    return(
        <Routes>
            <Route path="/" element={<Dashboard/>}/>
            <Route path="/reported/ioc"  element={<IocPage/>}/>
            <Route path="/reported/cve"  element={<CvePage/>}/>
            <Route path="/active/groups" element={<GroupsPage/>}/>
            <Route path="/disclaimer" element={<DisclaimerPage/>}/>
            <Route path="/*" element={<NotFoundPage/>}/>
        </Routes>
    )
}