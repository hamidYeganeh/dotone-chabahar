"use client";

import "@neshan-maps-platform/maplibre-sdk/style.css";
import { Button } from "@kit/Button";
import { neshanMapStyles } from "./NeshanMap.styles";
import type { NeshanMapProps } from "./NeshanMap.types";
import { useNeshanMap } from "./useNeshanMap";

export const NeshanMap = (props: NeshanMapProps) => {
  const { className, labels } = props;
  const styles = neshanMapStyles();
  const { containerRef, status, retry } = useNeshanMap(props);
  const message = status === "ready" ? null : labels[status];

  return (
    <div className={styles.root({ className })}>
      {status !== "unavailable" && (
        <div ref={containerRef} className={styles.map()} dir="ltr" />
      )}
      <div className={styles.status()}>
        <p role="status">
          {message && <span className={styles.message()}>{message}</span>}
        </p>
        {status === "error" && (
          <Button className="pointer-events-auto" size="sm" onClick={retry}>
            {labels.retry}
          </Button>
        )}
      </div>
    </div>
  );
};
