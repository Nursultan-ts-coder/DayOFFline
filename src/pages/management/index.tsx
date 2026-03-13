import userService, { type CreateUserReq, type ManagedUser } from "@/api/services/userService";
import { Button } from "@/ui/button";
import { Card, CardContent, CardHeader } from "@/ui/card";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/ui/dialog";
import { Input } from "@/ui/input";
import { Label } from "@/ui/label";
import { Switch } from "@/ui/switch";
import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const EMPTY_FORM: CreateUserReq = {
	fullName: "",
	username: "",
	password: "",
	telegramUsername: "",
	isAdmin: false,
};

export default function ManagementPage() {
	const [users, setUsers] = useState<ManagedUser[]>([]);
	const [loading, setLoading] = useState(false);
	const [open, setOpen] = useState(false);
	const [form, setForm] = useState<CreateUserReq>(EMPTY_FORM);
	const [submitting, setSubmitting] = useState(false);

	const fetchUsers = async () => {
		setLoading(true);
		try {
			const data = await userService.getUsers();
			setUsers(data);
		} catch {
			// error toast handled by apiClient
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchUsers();
	}, []);

	const set = (field: keyof CreateUserReq) => (e: React.ChangeEvent<HTMLInputElement>) =>
		setForm((prev) => ({ ...prev, [field]: e.target.value }));

	const isValid = form.fullName.trim() && form.username.trim() && form.password.trim() && form.telegramUsername.trim();

	const handleAdd = async () => {
		if (!isValid) return;
		setSubmitting(true);
		try {
			const newUser = await userService.createUser({
				...form,
				fullName: form.fullName.trim(),
				username: form.username.trim(),
				telegramUsername: form.telegramUsername.trim(),
			});
			setUsers((prev) => [...prev, newUser]);
			toast.success("User added successfully");
			setForm(EMPTY_FORM);
			setOpen(false);
		} catch {
			// error toast handled by apiClient
		} finally {
			setSubmitting(false);
		}
	};

	const handleToggleAdmin = async (record: ManagedUser, checked: boolean) => {
		try {
			await userService.setAdmin(record.id, checked);
			setUsers((prev) => prev.map((u) => (u.id === record.id ? { ...u, isAdmin: checked } : u)));
		} catch {
			// error toast handled by apiClient
		}
	};

	const columns: ColumnsType<ManagedUser> = [
		{
			title: "Full Name",
			dataIndex: "fullName",
		},
		{
			title: "Username",
			dataIndex: "username",
		},
		{
			title: "Telegram",
			dataIndex: "telegramUsername",
			render: (val: string) => `@${val}`,
		},
		{
			title: "Admin",
			dataIndex: "isAdmin",
			align: "center",
			width: 100,
			render: (value: boolean, record) => (
				<Switch checked={value} onCheckedChange={(checked) => handleToggleAdmin(record, checked)} />
			),
		},
	];

	return (
		<>
			<Card>
				<CardHeader>
					<div className="flex items-center justify-between">
						<span>User List</span>
						<Button onClick={() => setOpen(true)}>Add User</Button>
					</div>
				</CardHeader>
				<CardContent>
					<Table rowKey="id" size="small" loading={loading} pagination={false} columns={columns} dataSource={users} />
				</CardContent>
			</Card>

			<Dialog open={open} onOpenChange={setOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Add User</DialogTitle>
					</DialogHeader>
					<div className="flex flex-col gap-4 py-2">
						<div className="flex flex-col gap-1.5">
							<Label htmlFor="fullName">Full Name</Label>
							<Input id="fullName" value={form.fullName} onChange={set("fullName")} placeholder="John Doe" />
						</div>
						<div className="flex flex-col gap-1.5">
							<Label htmlFor="username">Username</Label>
							<Input id="username" value={form.username} onChange={set("username")} placeholder="johndoe" />
						</div>
						<div className="flex flex-col gap-1.5">
							<Label htmlFor="password">Password</Label>
							<Input
								id="password"
								type="password"
								value={form.password}
								onChange={set("password")}
								placeholder="••••••••"
							/>
						</div>
						<div className="flex flex-col gap-1.5">
							<Label htmlFor="telegramUsername">Telegram Username</Label>
							<Input
								id="telegramUsername"
								value={form.telegramUsername}
								onChange={set("telegramUsername")}
								placeholder="johndoe (without @)"
							/>
						</div>
						<div className="flex items-center gap-3">
							<Label htmlFor="isAdmin">Admin</Label>
							<Switch
								id="isAdmin"
								checked={form.isAdmin}
								onCheckedChange={(checked) => setForm((prev) => ({ ...prev, isAdmin: checked }))}
							/>
						</div>
					</div>
					<DialogFooter>
						<Button variant="outline" onClick={() => setOpen(false)} disabled={submitting}>
							Cancel
						</Button>
						<Button onClick={handleAdd} disabled={submitting || !isValid}>
							{submitting ? "Adding..." : "Add"}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</>
	);
}
