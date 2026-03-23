import {Sparkles} from "lucide-react";

export default function RecipeAdvises({tips}: {tips: string[]}) {

    return (
        <section className="mt-4 rounded-2xl border border-stone-200 bg-white/80 p-5 shadow-sm">
            <div className="flex gap-3 items-center">
                <Sparkles className={`bg-primary/15 p-2 flex h-10 w-10 shrink-0 items-center justify-center text-primary rounded-full`} />

                <h2 className="font-display text-2xl">Полезные советы</h2>
            </div>

            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-stone-700">
                {tips.map((tip) => (
                    <li
                        key={tip}
                        className="rounded-lg bg-stone-50 px-3 py-2"
                    >
                        {tip}
                    </li>
                ))}
            </ul>
        </section>
    )
}