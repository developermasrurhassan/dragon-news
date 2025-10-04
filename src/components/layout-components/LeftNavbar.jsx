import { useEffect, useState } from 'react';
import { NavLink } from 'react-router';

const LeftNavbar = () => {
    //fetch categories data
    const [categories, setCategories] = useState([])
    useEffect(() => {
        fetch(`https://openapi.programming-hero.com/api/news/categories`)
            .then(res => res.json())
            .then(data => {
                setCategories(data)
                setCategories(data.data.news_category);
            })
    }, [])

    return (
        <div className='space-y-4'>
            <h2 className="font-semibold text-xl">All Categories ({categories.length})</h2>
            <div className='flex flex-col gap-2 text-left'>
                {
                    categories.map(category => <NavLink to={`/category/${category.category_id}`} className='py-3 px-3 rounded-md bg-transparent text-left my-2 text-gray-400 border-none hover:text-black hover:font-semibold'
                        key={category.category_id}
                    >{category.category_name}</NavLink>)
                }
            </div>

        </div>
    );
};

export default LeftNavbar;