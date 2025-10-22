const initiatives = [
  {
    council: 'Presidential Committee',
    title: 'Passion Project',
    description: 'Each student pursues a year-long passion project (e.g., art portfolio, app development, environmental campaign, short film), supported by faculty mentors and periodic checkpoints, culminating in a showcase where they present their work to peers, parents, and the community.',
    image: 'presidential.jpg', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
  {
    council: 'Academic Affairs Committee',
    title: 'Buddy Program',
    description: 'Developing innovative study programs and peer tutoring systems to elevate academic achievement across all grade levels.',
    image: 'academic.jpeg', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
  {
    council: 'Sports Committee',
    title: 'Breakbusters',
    description: 'A dynamic interclass sports tournament held during school break times, which fosters teamwork, boosts school spirit, and adds a fun, competitive spark to the school day—all while keeping the rivalry lighthearted and inclusive.',
    image: 'sports.png', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
  {
    council: 'Artificial Intelligence Committee',
    title: 'AI Education Workshops',
    description: 'Hosting workshops and seminars to educate students and staff about the ethical use of AI, its applications in various fields, and how to leverage AI tools for learning and creativity.',
    image: 'image2.jpg', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
  {
    council: 'Community Service Committee',
    title: 'Pinktober',
    description: 'Hosting Breast Cancer Awareness Month activities, including fundraising events, educational sessions, and community outreach programs to support breast cancer research and patients.',
    image: 'pinktober.jpg', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
  {
    council: 'Medical Society',
    title: 'Dubai Scholars Medical Debate Season 2',
    description: 'A series of debates on contemporary medical topics, encouraging critical thinking and public speaking skills among students interested in healthcare careers.',
    image: 'dsms.jpeg', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
  {
    council: 'Events and Outreach Committee',
    title: 'DUSCAN',
    description: 'Hosting a virtual internation exchange forum where students of our school can interact with students from other international schools, sharing cultures, ideas, and experiences to foster global understanding and friendships.',
    image: 'image4.jpeg', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
  {
    council: 'Yusai\'d Committee',
    title: 'Project Hayat and Project Taawun',
    description: 'Opportunities for students to engage in meaningful community service projects that support our local community\'s ecological wellbeing and workers\' welfare.',
    image: 'yusaid.jpg', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
  {
    council: 'STEM Committee',
    title: 'Dubai Scholars Water Rocket Competition',
    description: 'Organizing an inter-school competition where students build and launch water rockets, promoting STEM learning through hands-on experience in physics, engineering, and teamwork.',
    image: 'image3.jpeg', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
  {
    council: 'Dubai Scholars GirlUp Club',
    title: 'Gender Equality Debates and Community Drive Teams',
    description: 'Organizing debates on the topic of equality and leading by fundraising community initiatives',
    image: 'image5.jpeg', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
  {
    council: 'TEDx Organising Committee',
    title: 'TEDx Circles',
    description: 'An interesting opportunity for students and teachers alike to discuss and reflect upon the TEDx presentations in our school allowing for the sharing of ideas and perspectives.',
    image: 'tedx.png', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
  {
    council: 'Media and Communications Committee',
    title: 'Student and Alumni Takeovers',
    description: 'An Instagram page takeover by students and alumni to showcase their experiences and achievements, creating a sense of community and inspiring current students.',
    image: 'media.jpg', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
  {
    council: 'Sustainability Committee',
    title: 'Hydroponics Farm',
    description: 'A student-led initiative to design, build, and maintain a hydroponics farm on school grounds, developing sustainable agriculture practices and educating the school community about farming practices.',
    image: 'hydroponics.jpg', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
  {
    council: 'Wellbeing Committee',
    title: 'Gratitude Wall',
    description: 'A dedicated space where students and staff can post notes of gratitude and positive affirmations, fostering a culture of appreciation and mental well-being within the school community.',
    image: 'bulletin.jpg', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
  {
    council: 'Arts and Culture Committee',
    title: 'Community Stage',
    description: 'An opportunity for students to showcase their talents in music, drama, and dance through regular performances open to the school',
    image: 'community.jpg', // Place this image in public/initiatives/
    color: 'border-blue-500'
  },
];

export default function InitiativesSection() {
  return (
    <section id="initiatives" className="py-20 bg-summit-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-summit-blue mb-6">
            Key Council Initiatives
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-summit-royal via-summit-blue to-summit-royal mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the transformative initiatives each council is championing to enhance our school experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {initiatives.map((initiative, index) => (
            <div 
              key={index} 
              className={`card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 ${initiative.color} group`}
            >
              <div className="card-body p-6">
                <div className="mb-4">
                  <div className="bg-gray-100 rounded-lg p-0 min-h-48 flex items-center justify-center mb-4 group-hover:bg-gray-50 transition-colors overflow-hidden">
                    <img
                      src={`/initiatives/${initiative.image}`}
                      alt={initiative.title}
                      className="w-full h-48 object-cover rounded-lg"
                      style={{ aspectRatio: '4/3', maxHeight: '192px' }}
                    />
                  </div>
                </div>
                
                <div className="badge badge-outline text-summit-blue border-summit-blue mb-3">
                  {initiative.council}
                </div>
                <h3 className="card-title text-summit-blue text-xl mb-3 group-hover:text-summit-blue/80 transition-colors">
                  {initiative.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {initiative.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}