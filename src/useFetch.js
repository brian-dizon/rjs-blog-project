import { useState, useEffect } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // AbortController: This is a browser API used to cancel the fetch request if the component using this hook is unmounted (removed from the screen) before the fetch completes. This prevents "memory leak" errors in the console.
    const abortCont = new AbortController();

    // "signal: abortCont.signal" is the critical link between the browser's Fetch API and the AbortController you created.
    fetch(url, { signal: abortCont.signal })
      .then((res) => {
        if (!res.ok) {
          // It checks !res.ok to see if the server returned a bad status (like 404 Not Found) and throws a custom error.
          throw Error("could not fetch the data for that resource");
        }
        return res.json();
      })
      .then((data) => {
        setIsPending(false);
        setData(data);
        setError(null);
      })
      .catch((err) => {
        // By checking for AbortError, you ensure that you don't try to update the state (setIsPending, setError) for a component that no longer exists.
        if (err.name === "AbortError") {
          console.log("fetch aborted");
        } else {
          // auto catches network / connection error
          setIsPending(false);
          setError(err.message);
        }
      });

    // abort the fetch
    return () => abortCont.abort();
  }, [url]);

  return { data, isPending, error };
};

export default useFetch;
