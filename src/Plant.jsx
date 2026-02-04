export default function Plant({ plant, addToCart }) {
  return (
    <li className="plant">
      <figure>
        {plant.image} {plant.name}
      </figure>
      <button onClick={() => addToCart(plant)}>Add to Cart</button>
    </li>
  );
}
