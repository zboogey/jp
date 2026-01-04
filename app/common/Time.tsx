'use client';

import React, { useState, useEffect } from 'react';

export default function KazakhstanClock() {
    const [time, setTime] = useState<string>('');

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime(
                now.toLocaleTimeString('en-GB', {
                    hour: '2-digit',
                    minute: '2-digit',
                    timeZone: 'Asia/Almaty',
                    hour12: false,
                })
            );
        };

        updateTime();
        const timer = setInterval(updateTime, 1000);

        return () => clearInterval(timer);
    }, []);

    if (!time) {
        return (
            <span className="text-4xl md:text-5xl font-medium tracking-tighter opacity-0">
        00:00
      </span>
        );
    }

    return (
        <span className="text-4xl md:text-5xl font-medium tracking-tighter">
      {time}
    </span>
    );
}