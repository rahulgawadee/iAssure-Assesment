import features from '@/utils/features.json';

export default function HomeFeatures() {
  return (
    <section className="container mx-auto px-4 py-12">
     <h2 className="text-3xl font-extrabold text-center mb-8 text-blue-700">Our Features</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {features.map((feature, idx) => (
         <div
            key={idx}
           className="bg-white rounded-xl shadow-lg p-6 text-center transition-transform transform hover:-translate-y-2 hover:shadow-2xl"
          >     
       {feature.icon && (
            <div className="flex justify-center mb-4">
           <img src={feature.icon} alt={feature.title} className="h-12 w-12" />
             </div>
        )}
         <div className="font-bold text-lg mb-2 text-blue-600">
            {idx + 1}. {feature.title}
          </div>
         <div className="text-gray-600 text-base">{feature.description}</div>
          </div>
      ))}
    </div>
    </section>
  );
}
