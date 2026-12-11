import { createContext } from "react";
import { useState } from "react";

export const songContext = createContext()

export const SongContextProvider = ({children}) => {

    const [song, setSong] = useState({
        "url": "https://ik.imagekit.io/g18olhqfz/Backend/MoodWave/songs/Under_The_Influence_NqkJqz9drz.mp3",
        "posterUrl": "https://ik.imagekit.io/g18olhqfz/Backend/MoodWave/posters/Under_The_Influence_Q_tj4h8j9t.jpeg.",
        "title": "Lady Singham",
        "mood": "happy",
    })

    const [loading, setLoading] = useState(false)

    return (
        <songContext.Provider value={{loading, setLoading, song, setSong}}>
            {children}
        </songContext.Provider>
    )
}