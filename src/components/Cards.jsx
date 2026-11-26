function Card({text, price, notBloc, src, alt, div, button,}){
    return(
        <div className="card">
            <img 
            className="shoe-image"
            src={src}
            alt={alt}
            />
            <div className="avatar">{div}</div>
                <h2>{text}</h2>
          <p className="description">{notBloc}</p>
                 <h3>{price}com</h3>
                 <button>{button}</button>
        </div>
    )
}

export default Card;