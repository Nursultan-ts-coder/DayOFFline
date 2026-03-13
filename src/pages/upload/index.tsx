import fileService from "@/api/services/fileService";
import { Upload } from "@/components/upload";
import { Button } from "@/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/ui/card";
import type { UploadFile } from "antd";
import { useState } from "react";
import { toast } from "sonner";

export default function UploadPage() {
	const [fileList, setFileList] = useState<UploadFile[]>([]);
	const [uploading, setUploading] = useState(false);

	const handleSubmit = async () => {
		if (fileList.length === 0) return;
		setUploading(true);
		try {
			const files = fileList.map((item) => item.originFileObj as File);
			const results = await fileService.uploadMultiple(files);
			toast.success(`${results.length} file(s) uploaded successfully`);
			setFileList([]);
		} catch {
			// error toast handled by apiClient
		} finally {
			setUploading(false);
		}
	};

	return (
		<div className="flex flex-col gap-4">
			<Card className="w-full">
				<CardHeader>
					<CardTitle>Upload File</CardTitle>
				</CardHeader>
				<CardContent>
					<Upload
						name="file"
						beforeUpload={() => false}
						fileList={fileList}
						onChange={({ fileList: updated }) => setFileList(updated)}
					/>
				</CardContent>
				<CardFooter className="justify-end">
					<Button onClick={handleSubmit} disabled={uploading || fileList.length === 0}>
						{uploading ? "Uploading..." : "Upload"}
					</Button>
				</CardFooter>
			</Card>
		</div>
	);
}
