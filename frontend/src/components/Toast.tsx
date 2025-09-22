/** @format */

import {useEffect, useState, type JSX} from "react";

type ToastType = "SUCCESS" | "ERROR" | "INFO";

const bgStyles: Record<ToastType, string> = {
	SUCCESS: "bg-success",
	ERROR: "bg-error",
	INFO: "bg-info",
};
const textStyles: Record<ToastType, string> = {
	SUCCESS: "text-success",
	ERROR: "text-error",
	INFO: "text-info",
};

const icons: Record<ToastType, JSX.Element> = {
	SUCCESS: (
		<svg
			className='w-6 h-6 text-success'
			fill='none'
			stroke='currentColor'
			strokeWidth={2}
			viewBox='0 0 24 24'>
			<path
				strokeLinecap='round'
				strokeLinejoin='round'
				d='M5 13l4 4L19 7'
			/>
		</svg>
	),
	ERROR: (
		<svg
			className='w-6 h-6 text-error'
			fill='none'
			stroke='currentColor'
			strokeWidth={2}
			viewBox='0 0 24 24'>
			<path
				strokeLinecap='round'
				strokeLinejoin='round'
				d='M6 18L18 6M6 6l12 12'
			/>
		</svg>
	),
	INFO: (
		<svg
			className='w-6 h-6 text-info'
			fill='none'
			stroke='currentColor'
			strokeWidth={2}
			viewBox='0 0 24 24'>
			<path
				strokeLinecap='round'
				strokeLinejoin='round'
				d='M13 16h-1v-4h-1m1-4h.01M12 20.5a8.5 8.5 0 100-17 8.5 8.5 0 000 17z'
			/>
		</svg>
	),
};

export default function Toast({
	message,
	type = "INFO",
	duration = 4000,
	onClose,
}: {
	message: string;
	type?: ToastType;
	duration?: number;
	onClose: () => void;
}) {
	const [exiting, setExiting] = useState(false);
	const [progress, setProgress] = useState(100);

	useEffect(() => {
		// countdown progress bar
		const interval = setInterval(() => {
			setProgress((prev) => (prev > 0 ? prev - 100 / (duration / 100) : 0));
		}, 100);

		const timer = setTimeout(() => {
			setExiting(true);
			setTimeout(() => onClose(), 350);
		}, duration);

		return () => {
			clearInterval(interval);
			clearTimeout(timer);
		};
	}, [duration, onClose]);

	return (
		<div
			onClick={() => {
				setExiting(true);
				setTimeout(() => onClose(), 350);
			}}
			className={`cursor-pointer fixed top-6 right-6 z-[100] flex items-start gap-3 p-4 rounded-2xl shadow-lg backdrop-blur-md border border-border bg-white/90 ${
				textStyles[type]
			}  overflow-hidden
      ${exiting ? "animate-toast-out" : "animate-toast-in"}`}>
			{/* Icon */}
			<div>{icons[type]}</div>

			{/* Content */}
			<div className='flex-1'>
				<p className='text-sm font-medium'>{message}</p>
			</div>

			{/* Close button */}
			{/* <button
				onClick={() => {
					setExiting(true);
					setTimeout(() => onClose(), 350);
				}}
				className='ml-2 text-white/70 hover:text-white transition'>
				✕
			</button> */}

			{/* Progress bar */}
			<div
				className={`absolute bottom-0 left-0 h-1 ${bgStyles[type]}`}
				style={{width: `${progress}%`, transition: "width 0.1s linear"}}
			/>
		</div>
	);
}
