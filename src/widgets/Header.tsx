import { Github, Send } from "lucide-react";

export default function Header() {

    return (
        <header className="flex items-center justify-between border-b border-stone-200 bg-paper/95 md:px-10 px-5 py-5">
            <p className="font-display text-xl sm:text-2xl text-primary">Cookbook by wertas441</p>

            <div className="flex items-center gap-3">
                <a
                    href="https://t.me/idoorianGray"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Telegram"
                    className="rounded-full border border-stone-200 bg-white/70 p-2 text-ink transition-colors hover:border-primary hover:text-primary"
                >
                    <Send size={18} />
                </a>

                <a
                    href="https://github.com/wertas441/cookbook"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="rounded-full border border-stone-200 bg-white/70 p-2 text-ink transition-colors hover:border-primary hover:text-primary"
                >
                    <Github size={18} />
                </a>
            </div>
        </header>
    )
}