import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPosts } from "../../services/postService";
import PostList from "../PostList/PostList";
import SearchBox from "../SearchBox/SearchBox";
// import Modal from "../Modal/Modal";
// import Pagination from "../Pagination/Pagination";

import css from "./App.module.css";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";

export default function App() {
  const [query, setQuery] = useState("");
  const { data, fetchNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ["posts", query],
    queryFn: ({ queryKey, pageParam }) => {
      const [, query] = queryKey;
      return fetchPosts(query, pageParam);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      const nextPage = pages.length + 1;
      const totalPage = Math.ceil(lastPage.totalCount / 8);
      return nextPage < totalPage ? nextPage : undefined;
    },
    select: (data) => {
      return {
        ...data,
        posts: data.pages.flatMap((page) => page.posts),
      };
    },
  });

  const handleSearch = useDebouncedCallback((searchText) => {
    setQuery(searchText);
  }, 1000);
  const posts = data?.posts ?? [];
  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onSearch={handleSearch} />
        {/* <Pagination /> */}
        <button className={css.button}>Create post</button>
      </header>
      {/* <Modal>Передати через children компонент CreatePostForm або EditPostForm</Modal> */}
      <>
        {posts.length > 0 && <PostList posts={posts} />}
        <button
          disabled={isFetchingNextPage}
          onClick={() => {
            fetchNextPage();
          }}
        >
          {isFetchingNextPage ? "Page Loading..." : "Load More"}
        </button>
      </>
    </div>
  );
}
