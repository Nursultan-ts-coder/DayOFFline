import type { RouteObject } from "react-router";
import { Component } from "./utils";

export function getFrontendDashboardRoutes(): RouteObject[] {
	const frontendDashboardRoutes: RouteObject[] = [
		{ path: "management", element: Component("/pages/management") },
		{ path: "upload", element: Component("/pages/upload") },
	];
	return frontendDashboardRoutes;
}
