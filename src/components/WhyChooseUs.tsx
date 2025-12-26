// import { Users, Globe, Video, Award, Clock, HeadphonesIcon } from "lucide-react";

// const features = [
//   {
//     icon: <Users className="h-8 w-8" />,
//     title: "Expert Teachers",
//     description: "Certified Quran teachers with years of experience and Ijazah certification.",
//   },
//   {
//     icon: <Video className="h-8 w-8" />,
//     title: "1-on-1 Classes",
//     description: "Personalized attention with private online sessions tailored to your pace.",
//   },
//   {
//     icon: <Globe className="h-8 w-8" />,
//     title: "Learn Anywhere",
//     description: "Study from the comfort of your home with flexible scheduling options.",
//   },
//   {
//     icon: <Clock className="h-8 w-8" />,
//     title: "Flexible Timing",
//     description: "Choose class times that fit your schedule, available 24/7 globally.",
//   },
//   {
//     icon: <Award className="h-8 w-8" />,
//     title: "Certified Courses",
//     description: "Receive certificates upon course completion to track your progress.",
//   },
//   {
//     icon: <HeadphonesIcon className="h-8 w-8" />,
//     title: "24/7 Support",
//     description: "Dedicated support team available round the clock to assist you.",
//   },
// ];

// export default function WhyChooseUs() {
//   return (
//     <section className="py-16 bg-muted">
//       <div className="container mx-auto px-4">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl font-bold mb-4">Why Choose Us</h2>
//           <p className="text-muted-foreground max-w-2xl mx-auto">
//             Experience the best online Quran learning with our comprehensive approach 
//             to Islamic education.
//           </p>
//         </div>
        
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {features.map((feature) => (
//             <div
//               key={feature.title}
//               className="bg-background rounded-lg p-6 text-center transition-shadow hover:shadow-md"
//             >
//               <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
//                 {feature.icon}
//               </div>
//               <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
//               <p className="text-muted-foreground text-sm">{feature.description}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import { Users, Smile, BookOpen, Clock, UserCheck, MessageSquare } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our Quran learning programs are thoughtfully designed for both children and adults,
            ensuring effective, comfortable, and engaging learning for every age group.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* For Children */}
          <div className="bg-background rounded-xl p-8 shadow-sm">
            <h3 className="text-2xl font-semibold mb-6 text-start">For Children</h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold">Patient Teachers</h4>
                  <p className="text-sm text-muted-foreground">
                    Instructors trained to guide children with care, patience, and attention.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Smile className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold">Engaging Learning</h4>
                  <p className="text-sm text-muted-foreground">
                    Fun and interactive lessons that keep children motivated and interested.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold">Parental Feedback</h4>
                  <p className="text-sm text-muted-foreground">
                    Regular updates for parents on progress, performance, and improvement.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* For Adults */}
          <div className="bg-background rounded-xl p-8 shadow-sm">
            <h3 className="text-2xl font-semibold mb-6 text-start">For Adults</h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold">Beginner-Friendly</h4>
                  <p className="text-sm text-muted-foreground">
                    Structured classes designed for beginners as well as advanced learners.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold">Flexible Timings</h4>
                  <p className="text-sm text-muted-foreground">
                    Choose sessions that easily fit your personal or professional schedule.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                  <UserCheck className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold">Private Classes & Teacher Remarks</h4>
                  <p className="text-sm text-muted-foreground">
                    One-on-one lessons with personalized teacher remarks to help you improve effectively.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
