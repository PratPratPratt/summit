export default function MissionSection() {
  return (
    <section id="mission" className="py-20 bg-summit-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-summit-blue mb-6">
              Our Mission
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-summit-royal via-summit-blue to-summit-royal mx-auto mb-8"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <blockquote className="text-2xl md:text-3xl font-light text-gray-700 leading-relaxed italic">
                "Empowered Leaders - Stronger Communities"
              </blockquote>
              <div className="prose prose-lg text-gray-600">
                <p>
                  Our Leadership Summit represents the pinnacle of student governance, where visionary leaders unite to shape the future of our educational community. Through dedication, service, and unwavering commitment to excellence, our councils work together to create lasting impact.
                </p>
              </div>
            </div>
            
            <div className="relative flex items-center justify-center">
              <div className="shadow-xl border border-summit-royal/20 rounded-2xl bg-gradient-to-br from-gray-50 to-summit-royal/5 p-0">
                <img
                  src="/mission/mission-photo.jpg"
                  alt="Inspiring Leadership"
                  className="rounded-xl shadow-lg"
                  style={{ display: 'block', width: '100%', height: 'auto', maxWidth: '600px' }}
                />
              </div>
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-summit-royal rounded-full shadow-lg"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-summit-blue/60 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}