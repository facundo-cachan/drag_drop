"use client";

import { useEffect, useState } from "react";

// import { baseURL } from '@repo/config/endPoints';
// import type { NotificationDTO } from "@types/repo";

// FIXME: Replace
const NEXT_PUBLIC_COOKIE_NAME = "asdasda";
/* 
const mockNotifications: Array<any> = Array.from({ length: 7 }, (_, i) => {
  return {
    id: i + 1,
    name: faker.person.fullName(),
    img: faker.image.personPortrait({ size: 32 }),
    activity: faker.lorem.sentence(),
    title: faker.lorem.sentence({ min: 3, max: 5 }),
    time: faker.date.recent().toLocaleString(),
    status: Math.random() > 0.5 ? 0 : 1,
  };
});
 */
const getTokenFromCookie = (): string | null => {
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${NEXT_PUBLIC_COOKIE_NAME}=([^;]*)`),
  );
  return match ? decodeURIComponent(match[1] || "") : null;
};

const useNotifications = <T = any>() => {
  const [notifications, setNotifications] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = getTokenFromCookie();
    if (!token) {
      setError("No token found");
      setIsLoading(false);
      return;
    }

    const fetchNotifications = () => {
      try {
        if (notifications.length === 0) {
          setNotifications([]);
        }
        /*
        const res = await fetch(`${baseURL}/users/notifications`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) throw new Error('Failed to load notifications');
        const data = await res.json();
        setNotifications(data as NotificationDTO[]);
        */
      } catch (err: unknown) {
        setError(err as string);
      } finally {
        setIsLoading(false);
      }
    };

    fetchNotifications();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { notifications, isLoading, error };
};

export default useNotifications;
