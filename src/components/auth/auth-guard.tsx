import type { ReactNode } from "react";

interface AuthGuardProps {
	children: ReactNode;
	fallback?: ReactNode;
}

export const AuthGuard = ({ children }: AuthGuardProps) => {
	return <>{children}</>;
};
