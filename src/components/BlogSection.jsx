import Image from 'next/image';
import { MessageCircle, Share2 } from 'lucide-react';
import blogPosts from '@/utils/blog.json';

export default function BlogSection() {
  
    return (
    
    <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6 border-b-2 border-orange-400 inline-block pb-1">
        OUR BLOG
      </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {blogPosts.map((post, index) => (  <div key={index} className="bg-white border rounded-lg overflow-hidden shadow-sm">
            <div className="relative">
              {post.image && (
                <Image src={post.image}
                  alt={post.title}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover"
                />
              )}
              <div className="absolute top-4 left-4 bg-white px-3 py-1 text-center rounded shadow">
            <div className="text-lg font-bold leading-none">{post.date.split(' ')[0]}</div>
            <div className="text-xs uppercase">{post.date.split(' ')[1]}</div>
              </div>
            </div>
            <div className="p-5">
              <div className="inline-block bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded mb-2">
                {post.categories}
              </div>
              <h3 className="text-lg font-semibold mb-2">{post.title}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                {post.authorAvatar && (
                  <Image src={post.authorAvatar}
                    alt={post.author}
                    width={20}
                    height={20}
                    className="rounded-full"
                  />
                )}
            <span>{post.author}</span>
             <Share2 size={16} className="ml-4" />
            <div className="flex items-center gap-1 ml-2">
              <MessageCircle size={16} />
                <span className="text-orange-500 text-xs">{post.comments}</span>
              </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">{post.excerpt}</p>
       <a href={post.link} className="text-orange-500 font-semibold text-sm hover:underline">
           CONTINUE READING
             </a>
        </div>
       </div>
     ))}
  </div>
    </section>
  );
}
