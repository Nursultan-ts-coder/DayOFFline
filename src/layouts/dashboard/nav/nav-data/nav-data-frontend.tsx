import { Icon } from "@/components/icon";
import type { NavProps } from "@/components/nav";

export const frontendNavData: NavProps["data"] = [
	{
		name: "Pages",
		items: [
			{
				title: "Management",
				path: "/management",
				icon: <Icon icon="local:ic-management" size="24" />,
			},
			{
				title: "Upload",
				path: "/upload",
				icon: <Icon icon="eva:cloud-upload-fill" size="24" />,
			},
		],
	},
];
