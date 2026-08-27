import { useContext } from "react";
import UserContext from "./UserContext";
export default function Profile() {
  const user = useContext(UserContext);
  return <p>hello {user.age}</p>;
}
