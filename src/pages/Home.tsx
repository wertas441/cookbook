import {useLayoutEffect, useMemo, useState} from "react";
import {recipeNavigation} from "../shared";
import {ArrowRight, Search} from "lucide-react";
import { Link } from "react-router-dom";

export default function HomePage() {
    const [search, setSearch] = useState<string>('');

    useLayoutEffect(() => {
        document.title = "Главная | Мой сборник рецептов";
      }, []);

    const filteredSearch = useMemo(() => {
        if (search === '') return recipeNavigation

        return recipeNavigation.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
    }, [search]);

    return (
        <div className="py-10 md:py-14">
            <section className="rounded-2xl border border-stone-200/80 bg-linear-to-br from-white/80 to-white/55 p-6 shadow-sm md:p-8">
                <h1 className="font-display text-3xl text-ink md:text-5xl">
                    Мой собственный сборник рецептов
                </h1>

                <p className="mt-4 text-sm sm:text-base leading-relaxed">
                    Всем привет! В последнее время меня увлекла кулинария. Раньше я вообще этим не занимался, как и у большинства пацанов,
                    моим максимумом были макароны и яичница. Сейчас я понял, что готовка - это действительно интересное и полезное занятие.
                    Основные принципы моих рецептов - быстрота, относительная недороговизна, вкус и возможность готовить так на постоянной основе.
                    Понятно, что какие-то блюда могут немного отходить от этих правил, но в целом я стараюсь их придерживаться. Все рецепты ниже
                    я протестировал не один раз, так что если их смог приготовить такой рукожоп как я - вы точно справитесь :)
                </p>
            </section>

            <section className="mt-8">
                <div className={`flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-3 shadow-sm 
                    transition-all duration-200 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20`}
                >
                    <Search size={18} className="text-stone-500" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Поиск по названию..."
                        className={`w-full border-none bg-transparent text-sm text-ink placeholder:text-stone-400 focus:outline-none md:text-base`}
                    />
                </div>

                <p className="mt-3 text-sm text-stone-600">
                    Найдено рецептов: <span className="font-semibold text-ink">{filteredSearch.length}</span>
                </p>
            </section>

            <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredSearch.length > 0 ? (
                    filteredSearch.map((recipe) => (
                        <Link
                            key={recipe.id}
                            to={recipe.link}
                            className={`rounded-xl flex items-center justify-between cursor-pointer border border-stone-200 bg-white/80 p-5 shadow-sm 
                            transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md`}
                        >
                            <div className="">
                                <h2 className="font-display text-xl text-ink">{recipe.name}</h2>

                                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                                    {recipe.description || "Быстрый и понятный рецепт для повседневного рациона."}
                                </p>
                            </div>

                            <ArrowRight className={`text-red-500 mr-2`} />
                        </Link>
                    ))
                ) : (
                    <article className={`"rounded-xl border border-dashed border-stone-300 bg-white/60 p-6 text-center 
                        text-sm text-stone-600 sm:col-span-2 lg:col-span-3`}
                    >
                        По запросу ничего не найдено. Попробуй изменить формулировку поиска.
                    </article>
                )}
            </section>
        </div>
    )
}