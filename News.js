export default function News(props){
   return(
    <div className="News">
       <div className="news-img">
        {props.article.urlToImage?<img src={props.article.urlToImage} />:<p>No image available</p>}
       </div>
       <h2>{props.article.title}</h2>

       <p>{props.article.description?.substring(0,100).concat("...")}<a href={props.article.url} target="_blank">Read more</a></p>


       <div className="source">
        <p>{props.article.author}</p>
        <p>{props.article.source.name}</p>
       </div>

    </div>


   )

}