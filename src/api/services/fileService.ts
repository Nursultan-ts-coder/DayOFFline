import apiClient from "../apiClient";

export enum FileApi {
	Upload = "/file/upload",
}

export interface UploadedFile {
	id: string;
	filename: string;
	url: string;
	size: number;
	mimetype: string;
	createdAt: string;
}

const upload = (file: File): Promise<UploadedFile> => {
	const formData = new FormData();
	formData.append("file", file);
	return apiClient.post<UploadedFile>({
		url: FileApi.Upload,
		data: formData,
		headers: { "Content-Type": "multipart/form-data" },
	});
};

const uploadMultiple = (files: File[]): Promise<UploadedFile[]> => {
	const formData = new FormData();
	for (const file of files) {
		formData.append("files", file);
	}
	return apiClient.post<UploadedFile[]>({
		url: FileApi.Upload,
		data: formData,
		headers: { "Content-Type": "multipart/form-data" },
	});
};

export default { upload, uploadMultiple };
