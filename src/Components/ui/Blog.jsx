import React from 'react'

function Blog() {
    const blogs = [
        { image: "https://assets.prebuiltui.com/components/blog-sections/blogImg_1.png", alt: "Blog 1", author: "By John Mathew", readTime: "5 mins read", title: "How to Create Stunning Blog Layouts with Tailwind CSS" },
        { image: "https://assets.prebuiltui.com/components/blog-sections/blogImg_2.png", alt: "Blog 2", author: "By Alex Doe", readTime: "5 mins read", title: "Build a Professional Blog UI Using Tailwind CSS Components" },
        { image: "https://assets.prebuiltui.com/components/blog-sections/blogImg_3.png", alt: "Blog 3", author: "By Olivia Anna", readTime: "5 mins read", title: "From Header to Footer: Tailwind UI Components for Blogs" },
    ]

    return (
        <>
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');
                    *{
                        font-family: "Geist", sans-serif;
                    }
                `}
            </style>
            <section className="bg-white flex items-center justify-center px-4 py-16">
                <div className="max-w-[1100px]` w-full">
                    <div className="flex items-end justify-between mb-8">
                        <div>
                            <span className="text-sm text-zinc-500 border border-zinc-300 px-5 py-1 rounded-full">Blogs</span>
                            <h1 className="text-2xl sm:text-4xl font-medium text-zinc-900 mt-5">Articles on tailwind<br/>Blog designs</h1>
                        </div>
                        <a href="#" className="flex items-center gap-2 text-sm text-zinc-500 border border-zinc-300 px-4 py-2 rounded-lg transition-colors group">
                            View all blogs
                            <svg className='transition-transform duration-300 group-hover:translate-x-1' width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M.5 5.164h9.333M5.167.5l4.666 4.667-4.666 4.666" stroke="#71717B" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </a>
                    </div>

                    {/* Blog Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {blogs.map((blog) => (
                            <div key={blog.title} className="group cursor-pointer transition-all duration-300">
                                <img src={blog.image} alt={blog.alt} className="w-full object-cover rounded-2xl mb-5 transition-transform duration-500 group-hover:scale-105" />
                                <div className='flex items-center gap-4 mb-2'>
                                    <p className="text-xs text-zinc-600">{blog.author}</p>
                                    <div className='flex items-center gap-2'>
                                        <div className='h-[5px]" w-[5px]" rounded-full bg-green-600'></div>
                                        <span className="text-xs text-zinc-600">{blog.readTime}</span>
                                    </div>
                                </div>
                                <h3 className="text-base/6 font-medium text-zinc-800 max-w-2xs">{blog.title}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default Blog
