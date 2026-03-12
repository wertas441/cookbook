import {recipeNavigation} from "../shared";

export default function App() {

    return (
        <div className=" py-10 md:py-14">
            <section>
                <h1 className="section-title">
                    Мой собственный сборник рецептов
                </h1>

                <p className="">
                    Всем привет! В последнее время мне стала интересна кулинария, раньше я вообще никогда этим не увлекался и занимался,
                    как и у большинства пацанов моим максимумом было сварить макароны и пожарить яйца. Сейчас я понял что кулинария это очень интересное и полезное занятие.
                    Основные догматы моих рецептов - быстрота, относительная недороговизна, вкус, возможность потреблять такой рецепт на постоянной основе. Понятное дело
                    какие то рецепты будут отходить от этих принципов, но в основном будут придерживаться их. Все рецепты ниже были протестированы мною и не один раз, поверьте если
                    их смог приготовить такой рукожоп как я - вы точно справитесь)
                </p>
            </section>

            <section className="mt-8 grid gap-4 md:grid-cols-2">
                {recipeNavigation.map((recipe) => (
                    <article key={recipe.id} className="recipe-card">
                        <h2 className="font-display text-xl text-ink">{recipe.name}</h2>

                        <a className="mt-4 inline-block text-sm font-medium" href={recipe.link}>
                            Открыть рецепт
                        </a>
                    </article>
                ))}
            </section>
        </div>
    )
}