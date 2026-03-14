import {CookingPot, Dot, ShoppingBasket} from "lucide-react";

interface IProps {
    ingredients: string[];
    steps: string[];
}

export default function RecipeMainContent({ingredients, steps}: IProps) {

    return (
        <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <article className="rounded-2xl border border-stone-200 bg-white/80 p-5 shadow-sm lg:col-span-1">
                <div className="flex items-center gap-3">
                    <ShoppingBasket
                        className={`bg-primary/15 p-2 flex h-10 w-10 shrink-0 items-center justify-center text-primary rounded-full`}
                    />

                    <h2 className="font-display text-2xl">Ингредиенты</h2>
                </div>

                <ul className="mt-4 space-y-3">
                    {ingredients.map((item) => (
                        <li key={item} className="flex items-center ml-1.5 gap-2 text-sm text-stone-700">
                            <Dot />

                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </article>

            <article className="rounded-2xl border border-stone-200 bg-white/80 p-5 shadow-sm lg:col-span-2">
                <div className="flex gap-3 items-center">
                    <CookingPot
                        className={`bg-primary/15 p-2 flex h-10 w-10 shrink-0 items-center justify-center text-primary rounded-full`}
                    />

                    <h2 className="font-display text-2xl">Приготовление</h2>
                </div>

                <ol className="mt-4 space-y-3">
                    {steps.map((step, index) => (
                        <li key={step} className="flex items-center gap-3 rounded-xl border border-stone-100 bg-white/70 p-1.5">
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-primary">
                                    {index + 1}
                                </span>

                            <p className="text-sm leading-relaxed text-stone-700">{step}</p>
                        </li>
                    ))}
                </ol>
            </article>
        </section>
    )
}