"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const arrowClass =
  "bg-background hover:bg-secondary absolute top-1/2 hidden size-14 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full lg:flex";

export function Carousel({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => {
      setCanGoBack(list.scrollLeft > 4);
      setCanGoForward(
        list.scrollLeft + list.clientWidth < list.scrollWidth - 4,
      );
    };
    // O observer também dispara ao começar a observar, definindo o estado inicial.
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const list = listRef.current;
    list?.scrollBy({
      left: direction * list.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      <ul
        ref={listRef}
        className="scrollbar-none -mx-5 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 lg:mx-0 lg:scroll-px-0 lg:gap-5 lg:px-0"
      >
        {children}
      </ul>
      {canGoBack && (
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label={`Voltar em ${label}`}
          className={cn(arrowClass, "-left-7")}
        >
          <ChevronLeft aria-hidden />
        </button>
      )}
      {canGoForward && (
        <button
          type="button"
          onClick={() => move(1)}
          aria-label={`Avançar em ${label}`}
          className={cn(arrowClass, "-right-7")}
        >
          <ChevronRight aria-hidden />
        </button>
      )}
    </div>
  );
}
