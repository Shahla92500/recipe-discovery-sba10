import {useContext} from "react"
import { FavoriteContext } from "../context/FavoriteContext"

function FavoriteList() {
  const { favorites } = useContext(FavoriteContext);
  console.log(favorites);

  return (
    <>
      <h2>Favorites list</h2>
      {favorites.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        <ul>
          {favorites.map((id) => (
            <li key={id}>{id}</li>
          ))}
        </ul>
      )}
    </>
  );
}
export default FavoriteList;