import "react"
import { Star } from "lucide-react";
import Slider from "react-slick";

const CustomerReviews = () => {
  const testimonials = [
    { id: 1, name: "Sarah Ali", rating: 5, comment: "Meri nayi tote bag ki quality bohot zabardast hai. Uska leather premium lagta hai aur stitching bhi perfect hai. Highly recommend karunga!", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200" },
    { id: 2, name: "Emily Khan", rating: 5, comment: "Mujhe meri evening clutch par bohot se compliments milay hain. Bohat khoobsurat lagti hai aur events ke liye perfect size hai.", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200" },
    { id: 3, name: "Maria Fatima", rating: 5, comment: "Customer service outstanding thi! Unhone meri madad ki aur mujhe meri zarurat ke hisaab se best bag choose karwaya.", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200" },
    { id: 4, name: "Aisha Bukhari", rating: 4, comment: "Design bohot khoobsurat hai, aur quality bhi behtareen hai. Bas thoda zyada space hota toh aur accha hota.", image: "https://images.unsplash.com/photo-1524255684952-d7185b509571?auto=format&fit=crop&q=80&w=200" },
    { id: 5, name: "Olivia Shah", rating: 4, comment: "Mujhe meri crossbody bag bohot pasand aayi! Stylish aur practical hai, bas strap thoda lamba hona chahiye tha.", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200" },
    { id: 6, name: "Jessica Rehman", rating: 5, comment: "Sabse achi handbag maine kabhi khareedi hai. Har penny ke worth hai! Main dubara is store se zaroor khareedungi.", image: "https://images.unsplash.com/photo-1532073150508-0c1df022bdd1?auto=format&fit=crop&q=80&w=200" }
  ];
  
    
      const ratings = {
        5: 70,
        4: 20,
        3: 5,
        2: 3,
        1: 2
      };
    const sliderSettings = {
        dots: true,
        infinite: true,
        speed: 600,
        slidesToShow: 2,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [
          { breakpoint: 768, settings: { slidesToShow: 1 } } // For mobile view
        ]
      };
    return (
        <>
        <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif text-center mb-12">Customer Reviews</h2>

          {/* Rating Breakdown */}
          <div className="max-w-3xl mx-auto bg-gray-100 p-6 rounded-lg shadow-md mb-8">
            <h3 className="text-2xl font-semibold text-center mb-4">Overall Ratings</h3>
            <div className="space-y-3">
              {Object.entries(ratings)
                .reverse()
                .map(([stars, percentage]) => (
                  <div key={stars} className="flex items-center">
                    <div className="w-20 text-sm text-gray-600">{stars} stars</div>
                    <div className="flex-1 mx-4">
                      <div className="h-2 bg-gray-200 rounded">
                        <div
                          className="h-2 bg-yellow-400 rounded"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="w-16 text-sm text-gray-600">{percentage}%</div>
                  </div>
                ))}
            </div>
          </div>

          {/* Testimonials */}
          
          <div className="max-w-4xl mx-auto">
            <Slider {...sliderSettings}>
              {testimonials.map(testimonial => (
                <div key={testimonial.id} className="bg-gray-50 p-6 rounded-lg text-center">
                  <div className="flex flex-col items-center mb-4">
                    <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full" />
                    <h3 className="mt-4 font-semibold">{testimonial.name}</h3>
                    <div className="flex mt-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 italic">{testimonial.comment}</p>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>
        </>
    )
}

export default CustomerReviews