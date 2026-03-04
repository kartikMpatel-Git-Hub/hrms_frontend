import { GetAllTravel } from "@/api/TravelService"
import type { PagedRequestDto, TravelResponse } from "@/type/Types"
import { useQuery } from "@tanstack/react-query"
import { useEffect, useState } from "react"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { Card } from "@/components/ui/card"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { CircleAlert, Loader, PlaneTakeoff, Search } from "lucide-react"
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table"
import { useNavigate } from "react-router-dom"
import { Skeleton } from "@/components/ui/skeleton"
import AdminTravelCard from "./AdminTravelCard"

function AdminTravels() {
    const [paged, setPaged] = useState<PagedRequestDto>({
        pageNumber: 1,
        pageSize: 10
    })
    const [travels, setTravels] = useState<TravelResponse[]>()
    const [filteredTravels, setFilteredTravels] = useState<TravelResponse[]>()
    const [search, setSearch] = useState<string>("")
    const [loading, setLoading] = useState<boolean>(false)
    const navigator = useNavigate()

    const { isLoading, error, data } = useQuery({
        queryKey: ['travels', paged],
        queryFn: () => GetAllTravel(paged)
    })

    useEffect(() => {
        setLoading(true)
        if (data) {
            if (search.trim() === "") {
                setTravels(data.data)
                setFilteredTravels(data.data)
            } else {
                const filtered = data.data?.filter(
                    t =>
                        t.title.toLowerCase().includes(search.toLowerCase()) ||
                        t.location.toLowerCase().includes(search.toLowerCase()))
                setFilteredTravels(filtered)
            }
        }
        setTimeout(() => {
            setLoading(false)
        }, 500);
    }, [data, search])

    if (isLoading)
        return <p className='flex justify-center my-30'><Loader /> Loading...</p>

    if (error)
        return <p className='flex justify-center my-30'><CircleAlert /> an error occurred : {error.message}</p>


    return (
        <div>
            <div>
            </div>
            <Card className="m-2">
                <div className="flex justify-center font-bold text-2xl gap-1 mx-10"><PlaneTakeoff className="h-8" /><span>Travel List</span></div>
                <div className="mx-10">
                    <InputGroup className="">
                        <InputGroupInput placeholder="Search Travel..." onChange={(e) => setSearch(e.target.value)} value={search} />
                        <InputGroupAddon>
                            <Search />
                        </InputGroupAddon>
                        <InputGroupAddon align="inline-end">{travels?.length || 0} Results</InputGroupAddon>
                    </InputGroup>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableCell className="font-bold">Sr. No</TableCell>
                                <TableCell className="font-bold">Travel Name</TableCell>
                                <TableCell className="font-bold">Destination</TableCell>
                                <TableCell className="font-bold">Start Date</TableCell>
                                <TableCell className="font-bold">End Date</TableCell>
                                <TableCell className="font-bold">Created By</TableCell>
                                <TableCell className="font-bold">View</TableCell>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {
                                !loading ? (
                                    filteredTravels && filteredTravels?.length > 0
                                        ? filteredTravels.map((t, idx) => (
                                            <AdminTravelCard travel={t} key={t.id} idx={idx} />
                                        ))
                                        :
                                        <TableRow>
                                            <TableCell colSpan={5} >
                                                <div className="flex justify-center font-bold">
                                                    No Travel Found !
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                ) : (
                                    Array.from({ length: 5 }).map((_, i) => (
                                        <TableRow key={i}>
                                            <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                                            <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                                            <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                                            <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                                            <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                                            <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                                            <TableCell className="flex gap-2">
                                                <Skeleton className="h-8 w-8" />
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )

                            }
                        </TableBody>
                    </Table>
                </div>
            </Card>
            {data && data.totalPages >= 1 && (
                <div className="mt-8 flex justify-center">
                    <Pagination>
                        <PaginationContent>
                            <PaginationItem>
                                <PaginationPrevious
                                    onClick={() => setPaged(prev => ({ ...prev, pageNumber: Math.max(1, prev.pageNumber - 1) }))}
                                    disabled={paged.pageNumber === 1}
                                />
                            </PaginationItem>
                            {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((page) => (
                                <PaginationItem key={page}>
                                    <PaginationLink
                                        onClick={() => setPaged(prev => ({ ...prev, pageNumber: page }))}
                                        isActive={paged.pageNumber === page}
                                    >
                                        {page}
                                    </PaginationLink>
                                </PaginationItem>
                            ))}
                            <PaginationItem>
                                <PaginationNext
                                    onClick={() => setPaged(prev => ({ ...prev, pageNumber: Math.min(data.totalPages, prev.pageNumber + 1) }))}
                                    disabled={paged.pageNumber === data.totalPages}
                                />
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </div>
            )}
        </div>
    )
}

export default AdminTravels
