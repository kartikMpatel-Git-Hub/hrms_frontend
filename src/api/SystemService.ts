import type { SystemSettingsResponseDto } from "@/type/Types";
import api from "./Api";

export const GetSystemSettings = async (): Promise<SystemSettingsResponseDto> => {
    const response = await api.get<SystemSettingsResponseDto>(`/system-settings`)
    return response.data
}

export const UpdateDefaultHr = async (defaultHrId: number): Promise<SystemSettingsResponseDto> => {
    const response = await api.put<SystemSettingsResponseDto>(`/system-settings/default-hr`, { defaultHrId })
    return response.data
}

export const UpdateBirthdayImage = async (file: File): Promise<SystemSettingsResponseDto> => {
    const formData = new FormData()
    formData.append("BirthdayImage", file)
    const response = await api.put<SystemSettingsResponseDto>(`/system-settings/birthday-image`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
    })
    return response.data
}

export const UpdateAnniversaryImage = async (file: File): Promise<SystemSettingsResponseDto> => {
    const formData = new FormData()
    formData.append("AnniversaryImage", file)
    const response = await api.put<SystemSettingsResponseDto>(`/system-settings/anniversary-image`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
    })
    return response.data
}

export const UpdateDefaultProfileImage = async (file: File): Promise<SystemSettingsResponseDto> => {
    const formData = new FormData()
    formData.append("DefaultProfileImage", file)
    const response = await api.put<SystemSettingsResponseDto>(`/system-settings/default-profile-image`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
    })
    return response.data
}