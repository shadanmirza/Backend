import { getSong } from "../service/song.api";
import { useCallback, useContext } from "react";
import { songContext } from "../song.context";

export const useSong = () => {
    const context = useContext(songContext);

    const {loading, setLoading, song, setSong} = context;

    const handleGetSong = useCallback(async ({ mood }) => {
        setLoading(true);
        try {
            const data = await getSong({ mood });
            const selectedSong = Array.isArray(data.song) ? data.song[0] : data.song;
            if (!selectedSong) {
                throw new Error(`No songs are available for the ${mood} mood.`);
            }
            setSong(selectedSong);
            return selectedSong;
        } finally {
            setLoading(false);
        }
    }, [setLoading, setSong]);

    return { loading, song, handleGetSong };
};