import React, { useEffect, useRef, useState } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

const API_URL = process.env.REACT_APP_API_URL;

export default function Feed() {
  const parentRef = useRef();

  const [posts, setPosts] = useState([]);
  const [measurements, setMeasurements] = useState({});

  const [nextCursor, setNextCursor] = useState(null);
  const [isFetchingNext, setIsFetchingNext] = useState(false);
  const [isFetchingPrev, setIsFetchingPrev] = useState(false);

  const lastApiCall = useRef(null);

  // 🔥 NEW (Step 6)
  const previousScrollHeight = useRef(0);

  // ✅ expose measurement (TEST)
  useEffect(() => {
    window.getPostMeasurements = () => measurements;
  }, [measurements]);

  // ✅ expose API tracker (TEST)
  useEffect(() => {
    window.getLastApiRequest = () => lastApiCall.current;
  }, []);

  // ✅ Initial Load
  useEffect(() => {
    fetch(`${API_URL}/posts?limit=20`)
      .then(res => res.json())
      .then(data => {
        setPosts(data.data);
        setNextCursor(data.nextCursor);
      });
  }, []);

  // ✅ Fetch NEXT (scroll down)
  const fetchNext = async () => {
    if (!nextCursor || isFetchingNext) return;

    setIsFetchingNext(true);

    const res = await fetch(
      `${API_URL}/posts?limit=20&cursor=${nextCursor}`
    );
    const data = await res.json();

    setPosts(prev => [...prev, ...data.data]);
    setNextCursor(data.nextCursor);

    lastApiCall.current = {
      type: "fetch-next",
      cursor: nextCursor,
      limit: 20
    };

    setIsFetchingNext(false);
  };

  // ✅ Fetch PREVIOUS (scroll up) 🔥 UPDATED
  const fetchPrevious = async () => {
    if (isFetchingPrev || posts.length === 0) return;

    const el = parentRef.current;
    if (!el) return;

    setIsFetchingPrev(true);

    // 🧠 Save scroll height BEFORE update
    previousScrollHeight.current = el.scrollHeight;

    const firstId = posts[0].id;

    const res = await fetch(
      `${API_URL}/posts?limit=20&cursor=-${firstId}`
    );
    const data = await res.json();

    // Add items to TOP
    setPosts(prev => [...data.data, ...prev]);

    lastApiCall.current = {
      type: "fetch-previous",
      cursor: -firstId,
      limit: 20
    };

    setIsFetchingPrev(false);
  };

  // 🔥 Scroll position preservation (CRITICAL)
  useEffect(() => {
    const el = parentRef.current;

    if (!el || previousScrollHeight.current === 0) return;

    const newScrollHeight = el.scrollHeight;

    const heightDiff = newScrollHeight - previousScrollHeight.current;

    // Maintain same viewport position
    el.scrollTop += heightDiff;

    previousScrollHeight.current = 0;
  }, [posts]);

  // ✅ Scroll Detection
  useEffect(() => {
    const el = parentRef.current;
    if (!el) return;

    const handleScroll = () => {
      const scrollTop = el.scrollTop;
      const scrollHeight = el.scrollHeight;
      const clientHeight = el.clientHeight;

      // 🔽 near bottom
      if (scrollTop + clientHeight >= scrollHeight - 200) {
        fetchNext();
      }

      // 🔼 near top
      if (scrollTop <= 200) {
        fetchPrevious();
      }
    };

    el.addEventListener("scroll", handleScroll);

    return () => el.removeEventListener("scroll", handleScroll);
  }, [posts, nextCursor]);

  // ✅ Virtualizer
  const rowVirtualizer = useVirtualizer({
    count: posts.length,
    getScrollElement: () => parentRef.current,

    estimateSize: (index) => {
      const post = posts[index];
      return measurements[post?.id] || 150;
    },

    overscan: 5
  });

  return (
    <div
      ref={parentRef}
      data-test-id="scroll-container"
      style={{
        height: "100vh",
        overflowY: "auto",
        border: "1px solid black"
      }}
    >
      <div
        data-test-id="sizer-element"
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
          position: "relative"
        }}
      >
        {rowVirtualizer.getVirtualItems().map(virtualRow => {
          const post = posts[virtualRow.index];
          if (!post) return null;

          return (
            <div
              key={post.id}
              data-test-id={`post-item-${post.id}`}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${virtualRow.start}px)`
              }}
            >
              <div
                ref={(el) => {
                  if (!el) return;

                  const height = el.getBoundingClientRect().height;

                  if (measurements[post.id] !== height) {
                    setMeasurements(prev => ({
                      ...prev,
                      [post.id]: height
                    }));
                  }
                }}
                data-test-id="post-item"
                style={{
                  padding: "10px",
                  borderBottom: "1px solid gray"
                }}
              >
                {!measurements[post.id] ? (
                  <div
                    data-test-id="post-placeholder"
                    style={{
                      minHeight: "80px",
                      background: "#eee"
                    }}
                  />
                ) : (
                  <>
                    <div data-test-id="post-author">
                      {post.author}
                    </div>

                    <div data-test-id="post-content">
                      {post.content}
                    </div>

                    <div data-test-id="post-media">
                      {post.media.type === "image" && (
                        <img
                          src={post.media.urls[0]}
                          alt=""
                          width="100%"
                        />
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}