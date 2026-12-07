import axios from "axios";
import React, { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import UserCard from "./UserCard";

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (feed !== null) return;

    const getFeed = async () => {
      try {
        const response = await axios.get(BASE_URL + "/user/feed", {
          withCredentials: true,
        });
        const users = Array.isArray(response.data)
          ? response.data
          : response.data?.data;

        if (!Array.isArray(users)) {
          throw new Error("The feed response did not contain a user list.");
        }

        dispatch(addFeed(users));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load the feed.");
      }
    };

    getFeed();
  }, [dispatch, feed]);

  if (error) {
    return <p className="my-12 text-center text-error">{error}</p>;
  }

  if (!feed) {
    return <p className="my-12 text-center">Loading feed...</p>;
  }

  if (feed.length <= 0)
    return (
      <h1 className=" flex justify-center m-52 text-3xl">No more users!!!!</h1>
    );
  return (
    <div className="flex flex-col items-center gap-4 my-5">
      {feed.map((user) => <UserCard key={user._id} user={user} />)}
    </div>
  );
};

export default Feed;
