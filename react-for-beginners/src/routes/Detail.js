import { useEffect } from "react";
import {useParams} from "react-router-dom";

function Detail(){
    const {id} = useParams();
    const getMovie = async () => {
        const json = await (
            await fetch(`https://api.sampleapis.com/movies/animation/${id}`)
        ).json();
        console.log(json);
    }

    useEffect(()=>{
        getMovie();
    }, []);


    return (<h1>Detail for Movie ID: {id}</h1>);
}

export default Detail;