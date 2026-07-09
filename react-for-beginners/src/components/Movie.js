import PropTypes from "prop-types";
function Movie({coverImg, title, summary, genres, year}){
    return (<div>
                <img src = {coverImg} alt={title}></img>
                <h2>{title}</h2>
                <p>Summary: {summary}</p>
                <ul>
                    {genres.map((genre) => (
                        <li key={genre}>{genre}</li>
                    ))}
                </ul>
            </div>
    );
}

Movie.propTypes = {
    coverImg: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
    genres: PropTypes.arrayOf(PropTypes.string).isRequired,
    year: PropTypes.number.isRequired
}   
export default Movie;