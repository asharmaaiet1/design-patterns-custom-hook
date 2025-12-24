import { useResource } from "./resource.hook";

export const BookInfo = ({ bookId }) => {
  const book = useResource(`/books/${bookId}`);
  const { name, price, title, pages } = book || {};

  return book ? (
    <>
      <h2>{name}</h2>
      <p>{price}</p>
      <p>Title: {title}</p>
      <p>No Of Pages: {pages}</p>
    </>
  ) : (
    <h1>Loading....</h1>
  );
};
