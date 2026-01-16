"use client";

//add useeffect and useref, as well as spin.js
import { useEffect, useRef } from "react";
import { Spinner } from "spin.js";

//construct overlay
export default function LoadingOverlay() {
    //add reference for spinner
    const spinnerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!spinnerRef.current) return;

        //not really needed, but it helps make it more pretty
        const spinner = new Spinner({
            lines: 12,
            length: 12,
            width: 5,
            radius: 14,
            scale: 1.0,
            corners: 1,
            speed: 1.2,
            color: "#ffffff",
            top: "50%",
            left: "50%",
            className: "spinner",
        }).spin(spinnerRef.current);

        return () => {
            spinner.stop();
        };
    }, []);

    //actually return the spinner element itself
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div ref={spinnerRef} />
        </div>
    );
}