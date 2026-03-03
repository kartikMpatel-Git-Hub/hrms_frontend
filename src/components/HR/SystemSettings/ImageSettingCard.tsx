import { useRef, useState } from "react"
import { toast } from "sonner"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Camera, ImageIcon, Loader2, Upload } from "lucide-react"

function ImageSettingCard({
    title,
    description,
    currentUrl,
    onUpload,
    isPending,
}: {
    title: string
    description: string
    currentUrl: string
    onUpload: (file: File) => void
    isPending: boolean
}) {
    const inputRef = useRef<HTMLInputElement>(null)
    const [preview, setPreview] = useState<string | null>(null)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        if (!file.type.startsWith("image/")) {
            toast.error("Only image files are allowed")
            return
        }
        setSelectedFile(file)
        setPreview(URL.createObjectURL(file))
    }

    const handleSave = () => {
        if (!selectedFile) return
        onUpload(selectedFile)
        setSelectedFile(null)
        setPreview(null)
    }

    const displayUrl = preview ?? currentUrl

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                    <ImageIcon className="size-4" />
                    {title}
                </CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="relative mx-auto w-fit">
                    <img
                        src={displayUrl}
                        alt={title}
                        className="h-48 w-auto max-w-full rounded-lg border object-contain"
                    />
                    {preview && (
                        <span className="absolute top-2 right-2 rounded-full bg-yellow-500 px-2 py-0.5 text-[10px] font-medium text-white">
                            Preview
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-3">
                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleFileChange}
                    />
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => inputRef.current?.click()}
                        disabled={isPending}
                    >
                        <Camera className="mr-2 size-4" />
                        Choose Image
                    </Button>

                    {selectedFile && (
                        <Button
                            size="sm"
                            onClick={handleSave}
                            disabled={isPending}
                        >
                            {isPending ? (
                                <Loader2 className="mr-2 size-4 animate-spin" />
                            ) : (
                                <Upload className="mr-2 size-4" />
                            )}
                            Save
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}

export default ImageSettingCard
