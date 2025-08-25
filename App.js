
import { useEffect } from 'react';
import './App.css';
import News from './News';
import { useState } from 'react';

function App() {
  let [articles,setArticles] = useState([]);
  let [category,setCategory] = useState('india');
  let [date,setDate] = useState('');

  useEffect(() => {
    fetch(`https://newsapi.org/v2/everything?q=${category}&from=${date}&apiKey=67ebd664235a48b4b4b71fdeffc5a7a8`)
    .then(res => res.json())
    .then((news) =>{ 
      setArticles(news.articles);
      console.log(news)
    })

    .catch((error)=>{
      console.log(error)
    })

  },[category,date]);
  
  return (
    <div className="App">
      
      <header className='header'>
        <h1>News At Time</h1>
        <div className='rhs'>
          <input type="date" placeholder='yyyy-mm-dd' className='inputdate' onChange={(event) => {
            if(event.target.value!== ""){
            setDate(event.target.value);
            }
            else{
              setDate('');
            }
          }}></input>

         <input type='text' onChange={(event) => { 
          if(event.target.value!== ""){
            setCategory(event.target.value);
          }
          else{
            setCategory('india');
          }
          }} placeholder='Search News' className='input'></input>
        </div>

      </header>

      <section className='news-articles'>
        {
          articles.length!==0?

          articles.map(article => {
            return(
              <News article = {article} />
            )
          })

          :
          <h2>No news found for {category}</h2>  
        }
       
      </section>
    </div>
  );
}

export default App;
