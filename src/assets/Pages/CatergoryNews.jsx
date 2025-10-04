import { useLoaderData } from "react-router";
import NewsCart from "./NewsCart";

const CatergoryNews = () => {
    const { data: news } = useLoaderData();
    console.log(news);


    return (
        <div>

            <div>
                <h1 className="font-semibold mb-3">Dragon News Home</h1>
                <p className="text-gray-400">({news.length}) found is this category</p>
            </div>

            <div className="mb-5 p-3 border border-gray-300 rounded">

                {news.map(singleNews => <NewsCart key={singleNews._id} singleNews={singleNews} className="">

                </NewsCart>)}
            </div>
        </div>
    );
};

export default CatergoryNews;