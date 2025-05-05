import { useState, useEffect, useRef } from "react";

const useIntersectionObserver = (options = {}) => {
  const [intersectingElements, setIntersectingElements] = useState({});
  const observerRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // setIntersectingElements((prev) => ({
          //   ...prev,
          //   [entry.target.id]: entry.isIntersecting,
          // }));
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3, ...options }
    );

    observerRef.current.forEach((element) => {
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observerRef.current.forEach((element) => {
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, [options]);

  const setObserverRef = (index) => (el) => {
    if (el && !observerRef.current.includes(el)) {
      observerRef.current[index] = el;
    }
  };

  return [intersectingElements, setObserverRef];
};

export default useIntersectionObserver;
