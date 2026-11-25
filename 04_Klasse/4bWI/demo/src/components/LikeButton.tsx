import { useState } from "react";

interface LikeButtonProps {
    initialLikes?: number;
}

export function LikeButton({ initialLikes = 0 }: LikeButtonProps) {
    // Gedächtnis
    // setLikes(4)
    // setzt die variable likes und rendert neu
    const [likes, setLikes] = useState<number>(initialLikes);
    const [isLiked, setIsLiked] = useState<boolean>(false);



    const handleToggleLike = () => {
        if (isLiked) {
            setLikes(likes - 1);
            setIsLiked(false);
        } else {
            setLikes(likes + 1);
            setIsLiked(true);
        }
    };

    return (
        <button onClick={handleToggleLike}>
            {isLiked ? "Unlike" : "Like"} ({likes})
        </button>
    );
}