import { Button } from "@kit/Button";
import type { Driver } from "../data/request";
import { useState } from "react";
import { useForm } from "react-hook-form";
export function AssignmentForm({
  id,
  token,
  onAssigned,
}: {
  id: string;
  token: string;
  onAssigned: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<Driver>();
  const [error, setError] = useState("");
  async function assign(driver: Driver) {
    try {
      const response = await fetch("/api/admin/trips", {
        method: "PATCH",
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, driver }),
      });
      if (!response.ok) throw new Error();
      onAssigned();
    } catch {
      setError("تخصیص راننده انجام نشد. وضعیت درخواست را بررسی کنید.");
    }
  }
  return (
    <form onSubmit={handleSubmit(assign)} className="grid gap-theme-xs">
      <input
        aria-label="نام راننده"
        placeholder="نام راننده"
        required
        {...register("name")}
        className="rounded border p-2"
      />
      <input
        aria-label="مدل و رنگ خودرو"
        placeholder="مدل و رنگ خودرو"
        required
        {...register("car")}
        className="rounded border p-2"
      />
      <input
        aria-label="پلاک"
        placeholder="پلاک"
        required
        {...register("plate")}
        className="rounded border p-2"
      />
      <input
        type="url"
        aria-label="نشانی عکس راننده"
        placeholder="نشانی HTTPS عکس راننده (اختیاری)"
        {...register("avatarUrl")}
        className="rounded border p-2"
      />
      <input
        aria-label="کد راننده"
        placeholder="کد راننده (اختیاری)"
        {...register("code")}
        className="rounded border p-2"
      />
      {error && <p role="alert">{error}</p>}
      <Button type="submit" isPending={isSubmitting}>
        تخصیص راننده
      </Button>
    </form>
  );
}
