import { Rocket, ShieldCheck, Headphones, Package } from 'lucide-react';

export default function InfoBar() {
  const features = [
    {
      icon: <Rocket className="w-10 h-10 text-[#79a206]" />,
      title: "Free shipping & return",
      description: "Free shipping on orders over $100"
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-[#79a206]" />,
      title: "Money back guarantee",
      description: "100% money back guarantee"
    },
    {
      icon: <Headphones className="w-10 h-10 text-[#79a206]" />,
      title: "Online support 24/7",
      description: "We're always here to help"
    },
    {
      icon: <Package className="w-10 h-10 text-[#79a206]" />,
      title: "Secure payment",
      description: "All cards accepted"
    }
  ];

  return (
    <div className="bg-gray-50 py-8">
      <div className="container mx-auto px-4 flex justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
        <div key={index} className="flex items-center space-x-4">
             <div className="flex-shrink-0">
            {feature.icon}
              </div>
           <div>
                <h3 className="font-semibold text-[#212121]">{feature.title}</h3>
            <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          </div>
          ))}
        </div>
      </div>
    </div>
  );
}