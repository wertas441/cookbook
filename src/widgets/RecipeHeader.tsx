import {Link} from "react-router-dom";
import {ArrowLeft} from "lucide-react";

interface IProps {
    label: string;
    description: string;
}

export default function RecipeHeader({label, description}: IProps) {

    return (
        <>
            <Link
                to="/"
                className={`inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-white/70 px-3 py-2
                    text-sm text-stone-700 transition-all hover:border-primary hover:text-primary`}
            >
                <ArrowLeft size={16} />

                Назад к рецептам
            </Link>

            <section className={`mt-4 flex-row sm:flex items-center justify-between rounded-2xl border border-stone-200/80
                bg-linear-to-br from-white/80 to-white/55 p-6 shadow-sm md:p-8`}
            >
                <div className="">
                    <h1 className="mt-4 font-display text-3xl md:text-5xl">
                        {label}
                    </h1>

                    <p className="mt-4 w-full text-sm leading-relaxed text-stone-700 md:text-base">
                        {description}
                    </p>
                </div>
            </section>
        </>
    )
}