import {
    GetSystemSettings,
    UpdateDefaultHr,
    UpdateBirthdayImage,
    UpdateAnniversaryImage,
    UpdateDefaultProfileImage,
} from "@/api/SystemService"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import ImageSettingCard from "./ImageSettingCard"
import DefaultHrCard from "./DefaultHrCard"

function SystemSettings() {
    const queryClient = useQueryClient()

    const { data, isLoading } = useQuery({
        queryFn: GetSystemSettings,
        queryKey: ["system-settings"],
    })

    const { mutate: mutateBirthday, isPending: isBirthdayPending } =
        useMutation({
            mutationFn: UpdateBirthdayImage,
            onSuccess: () => {
                queryClient.invalidateQueries({
                    queryKey: ["system-settings"],
                })
                toast.success("Birthday image updated")
            },
            onError: () => toast.error("Failed to update birthday image"),
        })

    const { mutate: mutateAnniversary, isPending: isAnniversaryPending } =
        useMutation({
            mutationFn: UpdateAnniversaryImage,
            onSuccess: () => {
                queryClient.invalidateQueries({
                    queryKey: ["system-settings"],
                })
                toast.success("Anniversary image updated")
            },
            onError: () => toast.error("Failed to update anniversary image"),
        })

    const { mutate: mutateProfile, isPending: isProfilePending } = useMutation(
        {
            mutationFn: UpdateDefaultProfileImage,
            onSuccess: () => {
                queryClient.invalidateQueries({
                    queryKey: ["system-settings"],
                })
                toast.success("Default profile image updated")
            },
            onError: () =>
                toast.error("Failed to update default profile image"),
        }
    )

    const { mutate: mutateDefaultHr, isPending: isHrPending } = useMutation({
        mutationFn: UpdateDefaultHr,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["system-settings"] })
            toast.success("Default HR updated")
        },
        onError: () => toast.error("Failed to update default HR"),
    })

    if (isLoading) {
        return (
            <div className="mx-auto max-w-4xl space-y-6 p-6">
                <Skeleton className="h-8 w-48" />
                <div className="grid gap-6 md:grid-cols-2">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <Skeleton key={i} className="h-72 rounded-xl" />
                    ))}
                </div>
            </div>
        )
    }

    if (!data) return null

    return (
        <div className="mx-auto max-w-4xl space-y-6 p-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    System Settings
                </h1>
                <p className="text-muted-foreground text-sm">
                    Manage default images and HR configuration for the system.
                </p>
            </div>

            <Separator />

            <div className="grid gap-6 md:grid-cols-2">
                <ImageSettingCard
                    title="Birthday Image"
                    description="Default image displayed on employee birthday celebrations."
                    currentUrl={data.birthdayImageUrl}
                    onUpload={mutateBirthday}
                    isPending={isBirthdayPending}
                />

                <ImageSettingCard
                    title="Anniversary Image"
                    description="Default image displayed on work anniversary celebrations."
                    currentUrl={data.anniversaryImageUrl}
                    onUpload={mutateAnniversary}
                    isPending={isAnniversaryPending}
                />

                <ImageSettingCard
                    title="Default Profile Image"
                    description="Fallback avatar image for users without a profile picture."
                    currentUrl={data.defaultProfileImageUrl}
                    onUpload={mutateProfile}
                    isPending={isProfilePending}
                />

                <DefaultHrCard
                    currentHr={data.defaultHr}
                    onUpdate={mutateDefaultHr}
                    isPending={isHrPending}
                />
            </div>

            {data.updatedBy && (
                <Card>
                    <CardContent className="flex items-center gap-3 pt-0">
                        <Avatar size="sm">
                            <AvatarImage src={data.updatedBy.image} />
                            <AvatarFallback>
                                {data.updatedBy.fullName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                            </AvatarFallback>
                        </Avatar>
                        <p className="text-muted-foreground text-xs">
                            Last updated by{" "}
                            <span className="text-foreground font-medium">
                                {data.updatedBy.fullName}
                            </span>{" "}
                            on{" "}
                            {new Date(data.updatedAt).toLocaleDateString(
                                "en-US",
                                {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                }
                            )}
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}

export default SystemSettings
