function Card (){
    const title ="About Me";
    const description ="Hi, I'm Sophie! I am 17 years old and I go to Oakland Tech. One fun fact about me is that I have crooked pinkies.";
    const emoji="☀️";

    return (
        <div className="card">
            <span style ={{fontSize: "48px"}}>{emoji}</span>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}
export default Card;