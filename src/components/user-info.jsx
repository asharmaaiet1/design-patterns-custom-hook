import { useCurrentUser } from "./current-user.hook";
import { useResource } from "./resource.hook";
import { useDataSource } from "./data-source.hook";
import { useUser } from "./user.hook";
import axios from "axios";
import { useCallback } from "react";

const fetchFromServer = (resourceUrl) => async () => {
  const response = await axios.get(resourceUrl);
  return response.data;
};

export const UserInfo = ({ userId }) => {
  // const user = useCurrentUser();
  // const user = useResource(`/users/${userId}`);
  const fetchUser = useCallback(fetchFromServer(`/users/${userId}`), [userId]);
  const user = useDataSource(fetchUser);
  const { name, age, country, books } = user || {};
  return user ? (
    <>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Country: {country}</p>
      <ul>
        Books:{" "}
        {books.map((book, index) => (
          <li key={index}>{book}</li>
        ))}
      </ul>
    </>
  ) : (
    <h1>Loading....</h1>
  );
};
