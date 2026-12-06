"use client";

import "@neshan-maps-platform/maplibre-sdk/style.css";
import { neshanMapStyles } from "./NeshanMap.styles";
import type { NeshanMapProps } from "./NeshanMap.types";
import { useNeshanMap } from "./useNeshanMap";

export const NeshanMap = (props: NeshanMapProps) => {
  const { className, labels } = props;
  const styles = neshanMapStyles();
  const { containerRef, status } = useNeshanMap(props);
  const message = status === "ready" ? null : labels[status];

  return (
    <div className={styles.root({ className })}>
      {status !== "unavailable" && (
        <div ref={containerRef} className={styles.map()} dir="ltr" />
      )}
      {message && (
        <p role="status" className={styles.status()}>
          <span className={styles.message()}>{message}</span>
        </p>
      )}
    </div>
  );
};
