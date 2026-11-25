interface UserBadgeProps {
    username: string;
    role?: string;
    isOnline: boolean;
}

export function UserBadge({ username, role = "Member", isOnline }: UserBadgeProps) {
    return (
        <div className="badge">
            <h3>{username}</h3>
            <span>Role: {role}</span>
            <p>Status: {isOnline ? "Online" : "Offline"}</p>
        </div>
    );
}

