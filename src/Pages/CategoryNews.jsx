import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../Components/NewsCard';

const CategoryNews = () => {
    const { id } = useParams();
    const allNews = useLoaderData();
    const [category, setCategoryNews] = useState([])

    useEffect(() => {
        if (id == '0') {
            setCategoryNews(allNews); return
        }
        else if (id == '1') {
            const categorizedNews = allNews.filter(news => news?.others?.is_today_pick === true)
            setCategoryNews(categorizedNews)
        }
        else {
            const categorizedNews = allNews.filter(news => news.category_id === parseInt(id))
            console.log(categorizedNews)
            setCategoryNews(categorizedNews)
        }

    }, [allNews, id])

    console.log(id, allNews)
    return (
        <div>
            <h2 className='text-3xl font-semibold text-center text-gray-600'>Total <span>({category.length})</span> News Found</h2>
            <div className='grid grid-cols-1 gap-4 h-[2000px] overflow-scroll mt-8'>
                {
                    category.map(news => <NewsCard key={news.id} news={news}></NewsCard>)
                }

            </div>
        </div>
    );
};

export default CategoryNews;