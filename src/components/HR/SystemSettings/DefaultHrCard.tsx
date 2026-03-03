import { useEffect, useRef, useState } from "react"
import { GetHrByKey } from "@/api/JobService"
import useDebounce from "@/hook/useDebounce"
import type { UserReponseDto } from "@/type/Types"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CheckIcon, Loader2, UserIcon } from "lucide-react"

function DefaultHrCard({
    currentHr,
    onUpdate,
    isPending,
}: {
    currentHr?: UserReponseDto
    onUpdate: (hrId: number) => void
    isPending: boolean
}) {
    const [hrKey, setHrKey] = useState("")
    const [selectedHr, setSelectedHr] = useState<UserReponseDto | null>(null)
    const [showDropdown, setShowDropdown] = useState(false)
    const hrs = useDebounce<UserReponseDto>(hrKey, 500, GetHrByKey)
    const wrapperRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(e.target as Node)
            ) {
                setShowDropdown(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () =>
            document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    const handleSelect = (user: UserReponseDto) => {
        setSelectedHr(user)
        setHrKey("")
        setShowDropdown(false)
    }

    const handleSave = () => {
        if (!selectedHr) return
        onUpdate(selectedHr.id)
        setSelectedHr(null)
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                    <UserIcon className="size-4" />
                    Default HR
                </CardTitle>
                <CardDescription>
                    The default HR contact assigned to new employees and system
                    notifications.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {currentHr && (
                    <div className="flex items-center gap-3 rounded-lg border p-3">
                        <Avatar>
                            <AvatarImage src={currentHr.image} />
                            <AvatarFallback>
                                {currentHr.fullName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="text-sm font-medium">
                                {currentHr.fullName}
                            </p>
                            <p className="text-muted-foreground text-xs">
                                {currentHr.email}
                            </p>
                        </div>
                        <span className="bg-primary/10 text-primary ml-auto rounded-full px-2 py-0.5 text-xs font-medium">
                            Current
                        </span>
                    </div>
                )}

                {selectedHr && selectedHr.id !== currentHr?.id && (
                    <div className="flex items-center gap-3 rounded-lg border border-yellow-300 bg-yellow-50 p-3 dark:border-yellow-700 dark:bg-yellow-950/30">
                        <Avatar>
                            <AvatarImage src={selectedHr.image} />
                            <AvatarFallback>
                                {selectedHr.fullName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="text-sm font-medium">
                                {selectedHr.fullName}
                            </p>
                            <p className="text-muted-foreground text-xs">
                                {selectedHr.email}
                            </p>
                        </div>
                        <span className="ml-auto rounded-full bg-yellow-500/10 px-2 py-0.5 text-xs font-medium text-yellow-600">
                            Selected
                        </span>
                    </div>
                )}

                <div ref={wrapperRef} className="relative">
                    <Label className="mb-1.5">Search HR</Label>
                    <Input
                        placeholder="Type name or email to search…"
                        value={hrKey}
                        onChange={(e) => {
                            setHrKey(e.target.value)
                            setShowDropdown(true)
                        }}
                        onFocus={() => setShowDropdown(true)}
                    />
                    {showDropdown && hrs && hrs.length > 0 && (
                        <div className="bg-popover absolute z-50 mt-1 max-h-52 w-full overflow-y-auto rounded-md border shadow-md">
                            {hrs.map((hr) => (
                                <button
                                    key={hr.id}
                                    type="button"
                                    className="hover:bg-accent flex w-full items-center gap-3 px-3 py-2 text-left text-sm"
                                    onClick={() => handleSelect(hr)}
                                >
                                    <Avatar size="sm">
                                        <AvatarImage src={hr.image} />
                                        <AvatarFallback>
                                            {hr.fullName
                                                .split(" ")
                                                .map((n) => n[0])
                                                .join("")}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium">
                                            {hr.fullName}
                                        </p>
                                        <p className="text-muted-foreground truncate text-xs">
                                            {hr.email}
                                        </p>
                                    </div>
                                    {hr.id === currentHr?.id && (
                                        <CheckIcon className="text-primary size-4 shrink-0" />
                                    )}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {selectedHr && selectedHr.id !== currentHr?.id && (
                    <Button
                        size="sm"
                        onClick={handleSave}
                        disabled={isPending}
                    >
                        {isPending ? (
                            <Loader2 className="mr-2 size-4 animate-spin" />
                        ) : (
                            <CheckIcon className="mr-2 size-4" />
                        )}
                        Update Default HR
                    </Button>
                )}
            </CardContent>
        </Card>
    )
}

export default DefaultHrCard
