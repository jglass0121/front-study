import { useEffect, useState } from "react";
import {useParams} from "react-router-dom";

function Detail(){
    const {id} = useParams();
    const [movie, setMovie] = useState(null);
    
    const getMovie = async () => {
        const json = await (
            await fetch(`https://api.sampleapis.com/movies/animation/${id}`)
        ).json();
        console.log(json);
        setMovie(json);
    }

    useEffect(()=>{
        getMovie();

    }, []);

    //{movie && (...)} 이건 React에서 조건부 렌더링 할 때 쓰는 문법이야. 
    // 조건 && 보여줄 JSX
    // movie가 존재하면 (true) → 뒤에 있는 JSX를 렌더링
    // movie가 null / undefined / false면 → 아무것도 안 보여줌

    return (
        <div>
            <h1>Detail for Movie ID: {id}</h1>
            {movie && (
                <div>
                    <h2>{movie.title}</h2>
                    <p>{movie.description}</p>
                </div>
            )}
            {movie && <img src={movie.posterURL} alt={movie.title} />}
        </div>
    );
}

export default Detail;