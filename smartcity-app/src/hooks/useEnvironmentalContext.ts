import { useCallback, useEffect, useMemo, useState } from "react";

import {
  getWeather,
  type WeatherSnapshot,
} from "../services/environment/weatherService";

export type TimeGreeting =
  | "Good morning"
  | "Good afternoon"
  | "Good evening";

export interface EnvironmentalContext {
  greeting: TimeGreeting;
  userName: string;
  time: string;
  date: string;
  timezone: string;

  weather: WeatherSnapshot | null;

  loadingWeather: boolean;
  weatherError: string | null;

  refreshWeather: () => Promise<void>;
}

interface UseEnvironmentalContextOptions {
  userName?: string | null;
  latitude?: number;
  longitude?: number;
  refreshInterval?: number;
}

const DEFAULT_LATITUDE = -4.0435;
const DEFAULT_LONGITUDE = 39.6682;

const DEFAULT_REFRESH_INTERVAL = 15 * 60 * 1000;

function getGreeting(hour: number): TimeGreeting {
  if (hour < 12) {
    return "Good morning";
  }

  if (hour < 18) {
    return "Good afternoon";
  }

  return "Good evening";
}

function getSafeUserName(userName?: string | null): string {
  if (!userName?.trim()) {
    return "SmartBlue User";
  }

  return userName.trim();
}

export function useEnvironmentalContext({
  userName,
  latitude = DEFAULT_LATITUDE,
  longitude = DEFAULT_LONGITUDE,
  refreshInterval = DEFAULT_REFRESH_INTERVAL,
}: UseEnvironmentalContextOptions = {}): EnvironmentalContext {
  const [now, setNow] = useState(() => new Date());

  const [weather, setWeather] =
    useState<WeatherSnapshot | null>(null);

  const [loadingWeather, setLoadingWeather] =
    useState(true);

  const [weatherError, setWeatherError] =
    useState<string | null>(null);

  /*
   * Keep the dashboard clock alive.
   *
   * The UI should always know whether it is morning,
   * afternoon or evening without requiring a page refresh.
   */
  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  /*
   * Fetch current environmental conditions.
   */
  const refreshWeather = useCallback(async () => {
    setLoadingWeather(true);
    setWeatherError(null);

    try {
      const snapshot = await getWeather(
        latitude,
        longitude,
      );

      setWeather(snapshot);
    } catch (error) {
      console.error(
        "SmartBlue environmental weather error:",
        error,
      );

      setWeatherError(
        error instanceof Error
          ? error.message
          : "Unable to retrieve current weather conditions.",
      );
    } finally {
      setLoadingWeather(false);
    }
  }, [latitude, longitude]);

  /*
   * Initial weather load + automatic refresh.
   */
  useEffect(() => {
    void refreshWeather();

    const interval = window.setInterval(() => {
      void refreshWeather();
    }, refreshInterval);

    return () => {
      window.clearInterval(interval);
    };
  }, [refreshWeather, refreshInterval]);

  const environmentalContext = useMemo(() => {
    const kenyaTime = new Intl.DateTimeFormat(
      "en-KE",
      {
        timeZone: "Africa/Nairobi",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      },
    ).format(now);

    const kenyaDate = new Intl.DateTimeFormat(
      "en-KE",
      {
        timeZone: "Africa/Nairobi",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      },
    ).format(now);

    const hourParts = new Intl.DateTimeFormat(
      "en-GB",
      {
        timeZone: "Africa/Nairobi",
        hour: "numeric",
        hour12: false,
      },
    ).formatToParts(now);

    const hourPart = hourParts.find(
      (part) => part.type === "hour",
    );

    const hour = Number(
      hourPart?.value ?? now.getHours(),
    );

    return {
      greeting: getGreeting(hour),
      userName: getSafeUserName(userName),
      time: kenyaTime,
      date: kenyaDate,
      timezone: "Africa/Nairobi",
      weather,
      loadingWeather,
      weatherError,
      refreshWeather,
    };
  }, [
    now,
    userName,
    weather,
    loadingWeather,
    weatherError,
    refreshWeather,
  ]);

  return environmentalContext;
}

export default useEnvironmentalContext;
