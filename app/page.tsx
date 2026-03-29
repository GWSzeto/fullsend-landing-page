import { TelegramIcon, XIcon } from "@/components/icons";
import ThreeBackground from "@/components/three-background";
import Image from "next/image";

export default function Home() {
	return (
		<div className="relative h-dvh bg-black overflow-hidden flex flex-col">
			<ThreeBackground />
			<div className="noise-overlay" />

			<nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-5">
				<div className="flex items-center gap-8">
					<span className="text-lg font-normal text-white cursor-pointer hover:text-white">
						Home
					</span>
				</div>
				<a
					href="https://t.me/full_send_trade_bot"
					target="_blank"
					rel="noopener noreferrer"
					className="hidden md:flex items-center gap-2 rounded-full bg-white px-5 py-3 cursor-pointer hover:bg-neutral-100 transition-colors"
				>
					<TelegramIcon className="w-5 h-5 text-black" />
					<span className="text-black text-base font-medium">Get Started</span>
				</a>
			</nav>

			<main className="relative z-10 flex-1 flex flex-col items-start justify-end px-6 md:px-12 pb-16 md:pb-20">
				<h1 className="animate-fade-in-up opacity-0 delay-100 text-[48px] md:text-[90px] text-white font-light leading-[1] tracking-tight">
					FULLSEND<span className="text-accent-light font-light">.</span>TRADE
				</h1>

				<div className="animate-fade-in-up opacity-0 delay-200 flex items-center gap-3 mt-1 mb-8">
					<span className="text-base text-white font-light">Powered by</span>
					<Image
						src="/icon-white.png"
						alt="Polymarket"
						width={140}
						height={22}
						className="h-4 w-auto"
					/>
					<span className="text-base text-white font-light -ml-2">
						Polymarket
					</span>
				</div>

				<p className="animate-fade-in-up opacity-0 delay-300 text-base text-white font-medium max-w-[780px]">
					Your fastest edge on prediction markets.
				</p>
				<p className="animate-fade-in-up opacity-0 delay-300 text-base text-white italic mb-6">
					Trade like the 1%.
				</p>

				<div className="animate-fade-in-up opacity-0 delay-400">
					<a
						href="https://t.me/full_send_trade_bot"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2.5 rounded-full bg-white text-black px-5 py-3 font-medium text-base hover:bg-neutral-100 transition-colors"
					>
						<TelegramIcon className="w-5 h-5" />
						Get Started
					</a>
				</div>

				<div className="animate-fade-in-up opacity-0 delay-500 flex items-center gap-4 mt-8">
					<a
						href="https://x.com/fullsend_trade"
						target="_blank"
						rel="noopener noreferrer"
						className="text-neutral-400 hover:text-white transition-colors"
						aria-label="X (Twitter)"
					>
						<XIcon className="w-6 h-6" />
					</a>
					<a
						href="https://t.me/full_send_trade_bot"
						target="_blank"
						rel="noopener noreferrer"
						className="text-neutral-400 hover:text-white transition-colors"
						aria-label="Telegram"
					>
						<TelegramIcon className="w-6 h-6" />
					</a>
				</div>
			</main>
		</div>
	);
}
