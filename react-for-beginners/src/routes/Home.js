import { useEffect, useState } from "react";
import Movie from "../components/Movie";
function Home() {
    const [loading, setLoading] = useState(true);
    const [movies, setMovies]  = useState([]);
    const getMovies = async () => {
        const response = await (
            await fetch('https://api.sampleapis.com/movies/animation')
        ).json();
        setMovies(response);
        setLoading(false);
    }

    useEffect(()=>{
        getMovies();
    },[]);

    console.log(movies);
    return <div> 
        {loading ? <h1>Loading ... </h1> : <div>
            {movies.map((movie) => (
                <Movie 
                    key = {movie.id}
                    id = {movie.id}
                    coverImg={movie.posterURL}
                    title={movie.title}
                    summary={movie.descriptions}
                    year={movie.release_date}
                />
            ))}</div>}
     </div>
}

export default Home;