import axios from "axios";
import PropTypes from "prop-types";
import { Component } from "react";
import "./App.css";
import Movie from "./Movie";

const foodILike = [
  {
    id: 1,
    name: "kimchi",
    image:
      "https://shop.hansalim.or.kr/shopping/is/itm/100101024/100101024_1_568.jpg",
    rating: 5,
  },
  {
    id: 2,
    name: "ramen",
    image:
      "https://i.namu.wiki/i/3K_J10Ow-FSXikTijNbiF0q-Id_kj7h3Bz34bRvB9A0yMRZN3VbrrvtryDdZzvFaJApFRglZuoE_SikFIx0KSw.webp",
    rating: 4.3,
  },
  {
    id: 3,
    name: "samgiopsal",
    image:
      "https://i.namu.wiki/i/6ZCbrEVw84voYOrZZQlgJwew73vtJmxqcQbiJcfyObo0HMgO7oQcEYmsBrd-AAvd1pnFzUyRI91hDEv4-koAxQ.webp",
    rating: "4.8",
  },
  {
    id: 4,
    name: "chukumi",
    image:
      "https://static.wtable.co.kr/image/production/service/recipe/707/d403b168-c865-4b5e-9afb-58c48e5feaec.jpg",
    rating: 4.7,
  },
];

function Food({ name, picture, rating }) {
  return (
    <div>
      <h2>I like {name}</h2>
      <h4>{rating}/5.0</h4>
      <img src={picture} alt={name} />
    </div>
  );
}

Food.propTypes = {
  name: PropTypes.string.isRequired,
  picture: PropTypes.string.isRequired,
  rating: PropTypes.number,
};

function renderFood(dish) {
  return (
    <Food
      key={dish.id}
      name={dish.name}
      picture={dish.image}
      rating={dish.rating}
    />
  );
}

class App extends Component {
  state = {
    isLoading: true,
    movies: [],
  };
  getMovies = async () => {
    const {
      data: {
        data: { movies },
      },
    } = await axios.get(
      "https://movies-api.accel.li/api/v2/list_movies.json?sort_by=rating",
    );
    this.setState({ movies, isLoading: false });
  };
  componentDidMount() {
    this.getMovies();
  }
  render() {
    const { isLoading, movies } = this.state;
    return (
      <section className="container">
        {isLoading ? (
          <div className="loader">
            <span className="loader__text">Loading...</span>
          </div>
        ) : (
          <div className="movies">
            {movies.map((movie) => {
              return (
                <Movie
                  key={movie.id}
                  id={movie.id}
                  year={movie.year}
                  title={movie.title}
                  summary={movie.summary}
                  poster={movie.medium_cover_image}
                  genres={movie.genres}
                />
              );
            })}
          </div>
        )}
      </section>
    );
  }
}

export default App;
