export default function CTA() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-primary-600">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
          Ready to Optimize Your Inventory?
        </h2>
        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          Join thousands of businesses that trust Inventory Pro to manage their stock. 
          Start your free trial today - no credit card required.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
            Start Free Trial
          </button>
          <button className="bg-transparent text-white border-2 border-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary-600 transition">
            Schedule a Demo
          </button>
        </div>
        <p className="text-primary-100 mt-6 text-sm">
          ✓ 14-day free trial  ✓ No credit card required  ✓ Cancel anytime
        </p>
      </div>
    </section>
  )
}

