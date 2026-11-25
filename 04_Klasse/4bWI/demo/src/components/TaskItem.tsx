import { useState } from "react";

type Props = {
    title: string;
    priority?: string;
}

export default function TaskItem({ title, priority = "normal" }: Props) {

    const [isDone, setIsDone] = useState<boolean>(false);
    const handleClick = () => {
        setIsDone(!isDone)
    };
    return (
        <div>
            <div>{title}</div>
            <div>{priority}</div>

            <button onClick={handleClick}>{isDone ? "Undo" : "Complete"}</button>
        </div>
    )
}