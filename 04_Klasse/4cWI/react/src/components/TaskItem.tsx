import React from 'react'

type Props = {
    title: string,
    priority: number
}

export default function TaskItem({ title, priority }: Props) {
    const [isDone, setIsDone] = React.useState(false)
    return (
        <div>
            <h3>{title}</h3>
            <p>Priority: {priority}</p>
            <p>{isDone ? "true" : "false"}</p>
            <button onClick={() => {
                setIsDone(!isDone)
            }}>{isDone ? "Undo" : "Complete"}</button>
        </div>
    )
}