import {
  type CSSProperties,
  type Key,
  type ReactNode,
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import "./VirtualScroll.css";

type VirtualScrollProps<TItem> = {
  items: TItem[];
  renderItem: (item: TItem, index: number) => ReactNode;
  getKey?: (item: TItem, index: number) => Key;
  className?: string;
  style?: CSSProperties;
  estimateItemHeight?: number;
  overscan?: number;
  itemGap?: number;
  contentPadding?: number;
  followOutput?: boolean;
  bottomThresholdPx?: number;
};

function upperBound(values: number[], target: number) {
  let left = 0;
  let right = values.length;

  while (left < right) {
    const mid = (left + right) >>> 1;
    if (values[mid] <= target) left = mid + 1;
    else right = mid;
  }

  return left;
}

type MeasuredItemProps = {
  index: number;
  onHeight: (index: number, height: number) => void;
  style: CSSProperties;
  children: ReactNode;
};

const MeasuredItem = ({ index, onHeight, style, children }: MeasuredItemProps) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const next = el.getBoundingClientRect().height;
      onHeight(index, next);
    };

    update();

    const observer = new ResizeObserver(() => update());
    observer.observe(el);
    return () => observer.disconnect();
  }, [index, onHeight]);

  return (
    <div ref={ref} style={style}>
      {children}
    </div>
  );
};

export function VirtualScroll<TItem>({
  items,
  renderItem,
  getKey,
  className,
  style,
  estimateItemHeight = 64,
  overscan = 8,
  itemGap = 12,
  contentPadding = 16,
  followOutput = false,
  bottomThresholdPx = 48,
}: VirtualScrollProps<TItem>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const heightsRef = useRef<Map<number, number>>(new Map());
  const atBottomRef = useRef(true);

  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [measureVersion, setMeasureVersion] = useState(0);

  const setHeight = useCallback((index: number, height: number) => {
    const safeHeight = Math.max(0, Math.round(height));
    const prev = heightsRef.current.get(index);
    if (prev === safeHeight) return;
    heightsRef.current.set(index, safeHeight);
    setMeasureVersion(v => v + 1);
  }, []);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => setViewportHeight(el.clientHeight);
    update();

    const observer = new ResizeObserver(() => update());
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const maxIndex = items.length - 1;
    for (const key of heightsRef.current.keys()) {
      if (key > maxIndex) heightsRef.current.delete(key);
    }
  }, [items.length]);

  const { offsets, totalContentHeight } = useMemo(() => {
    const nextOffsets: number[] = new Array(items.length);
    let acc = 0;

    for (let i = 0; i < items.length; i++) {
      nextOffsets[i] = acc;
      const height = heightsRef.current.get(i) ?? estimateItemHeight;
      acc += height + itemGap;
    }

    const total = Math.max(0, acc - (items.length > 0 ? itemGap : 0));
    return { offsets: nextOffsets, totalContentHeight: total };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length, estimateItemHeight, itemGap, measureVersion]);

  const totalHeight = totalContentHeight + contentPadding * 2;

  const { startIndex, endIndexExclusive } = useMemo(() => {
    const count = items.length;
    if (count === 0) return { startIndex: 0, endIndexExclusive: 0 };

    const startTarget = Math.max(0, scrollTop - contentPadding);
    const endTarget = Math.max(0, scrollTop + viewportHeight - contentPadding);

    const start = Math.max(0, upperBound(offsets, startTarget) - 1 - overscan);
    const end = Math.min(count, upperBound(offsets, endTarget) + overscan);

    return { startIndex: start, endIndexExclusive: end };
  }, [items.length, offsets, overscan, scrollTop, viewportHeight, contentPadding]);

  useLayoutEffect(() => {
    if (!followOutput) return;
    const el = containerRef.current;
    if (!el) return;
    if (!atBottomRef.current) return;

    el.scrollTop = Math.max(0, totalHeight - el.clientHeight);
    setScrollTop(el.scrollTop);
  }, [followOutput, items.length, totalHeight]);

  const onScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;

    const nextScrollTop = el.scrollTop;
    setScrollTop(nextScrollTop);

    const distanceToBottom = totalHeight - (nextScrollTop + el.clientHeight);
    atBottomRef.current = distanceToBottom <= bottomThresholdPx;
  }, [bottomThresholdPx, totalHeight]);

  return (
    <div
      ref={containerRef}
      className={`virtualScroll${className ? ` ${className}` : ""}`}
      style={style}
      onScroll={onScroll}
    >
      <div className="virtualScrollInner" style={{ height: totalHeight }}>
        {items.slice(startIndex, endIndexExclusive).map((item, localIndex) => {
          const index = startIndex + localIndex;
          const key = getKey ? getKey(item, index) : index;
          const top = contentPadding + offsets[index];

          return (
            <MeasuredItem
              key={key}
              index={index}
              onHeight={setHeight}
              style={{
                position: "absolute",
                top,
                left: contentPadding,
                right: contentPadding,
                paddingBottom: index === items.length - 1 ? 0 : itemGap,
              }}
            >
              {renderItem(item, index)}
            </MeasuredItem>
          );
        })}
      </div>
    </div>
  );
}

