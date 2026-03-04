import { Button } from "@/components/ui/button"
import { TableCell, TableRow } from "@/components/ui/table"
import type { TravelResponse } from "@/type/Types"
import { ArrowUpRight, Eye, PlaneTakeoff } from "lucide-react"
import { useNavigate } from "react-router-dom"

function AdminTravelCard({ travel, idx }: { travel: TravelResponse, idx: number }) {

    const navigator = useNavigate()
    return (
        <TableRow >
            <TableCell>{idx + 1}</TableCell>
            <TableCell>{travel.title}</TableCell>
            <TableCell>{travel.location}</TableCell>
            <TableCell>{new Date(travel.startDate).toLocaleDateString()}</TableCell>
            <TableCell>{new Date(travel.endDate).toLocaleDateString()}</TableCell>
            <TableCell><Button variant={ "outline"} onClick={() => navigator(`../${travel.createdBy}`)}><Eye /></Button></TableCell>
            <TableCell className="flex gap-2">
                <Button onClick={() => navigator(`./${travel.id}`)}><ArrowUpRight /></Button>
            </TableCell>
        </TableRow>
    )
}

export default AdminTravelCard
