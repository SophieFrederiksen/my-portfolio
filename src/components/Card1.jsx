function Card1 (){
    const title ="Hiking";
    const description ="My favorite hobby is hiking. I love hiking in the bay area and also love backpacking in the Sierra Nevada. I rate this hobby a 10/10!";
    const emoji="🥾";

    return (
        <div className="card">
            <span style ={{fontSize: "48px"}}>{emoji}</span>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}
export default Card1;