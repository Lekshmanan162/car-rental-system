function CarCard(props) {

  
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow">

        <img
          src={props.image}
          className="card-img-top"
          alt={props.name}
          height="220"
        />

        <div className="card-body">

          <h4>{props.name}</h4>

          <p>Brand : {props.brand}</p>

          <p>Price : ₹{props.price}/Day</p>

          <button className="btn btn-primary w-100">
            Book Now
          </button>

        </div>
      </div>
    </div>
  );
}

export default CarCard;
