import React, { useEffect } from 'react'
import axios from 'axios'
import { useState} from 'react'

const Home = () => {
  const [randomContent, setrandomContent] = useState({
    title: "Initial Title",
    plot: "Quickly design and customize responsive mobile-first sites with Bootstrap, the world’s most popular front-end open source toolkit, featuring Sass variables and mixins, responsive grid system, extensive prebuilt components, and powerful JavaScript plugins.",
    poster: "https://m.media-amazon.com/images/M/MV5BMTYxNDA3MDQwNl5BMl5BanBnXkFtZTcwNTU4Mzc1Nw@@._V1_SX300.jpg",
  })
  const fetchRandomContent = async() => {
    const result = axios.get("https://fooapi.com/api/movies/rand");
     setrandomContent({
       title:result.data.data.title,
       plot: result.data.data.plot,
       poster:title.data.data.poster
     })

    // console.log(result.data.data);
  };
  
  useEffect(() => {
    fetchRandomContent();
  }, []);

  return (
    <div>
      <div class="px-4 py-5 my-5 text-center"> 

        <img class="d-block mx-auto mb-4" src={randomContent.poster} alt="" width="72" height="57"/> 

        <h1 class="display-5 fw-bold text-body-emphasis">{randomContent.title}</h1> 
        <div class="col-lg-6 mx-auto"> 
          <p class="lead mb-4">{randomContent.plot}</p> 
            <div class="d-grid gap-2 d-sm-flex justify-content-sm-center"> 
            <button type="button" class="btn btn-outline-secondary btn-lg px-4" onClick={fetchRandomContent}>random</button> 

            </div>
        </div> 
      </div>

      
    </div>
  )
}

export default Home
