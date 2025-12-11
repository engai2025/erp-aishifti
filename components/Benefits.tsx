export default function Benefits() {
  const benefits = [
    {
      title: 'Prevent Stockouts',
      description: 'Never run out of stock with automated alerts and intelligent reorder point management.',
    },
    {
      title: 'Reduce Overstock',
      description: 'Optimize inventory levels to minimize carrying costs and reduce waste from excess stock.',
    },
    {
      title: 'Save Time',
      description: 'Automate inventory tracking and reporting to free up time for strategic business activities.',
    },
    {
      title: 'Improve Accuracy',
      description: 'Eliminate manual errors with real-time tracking and automated stock count processes.',
    },
    {
      title: 'Better Forecasting',
      description: 'Use historical data and analytics to predict demand and optimize inventory planning.',
    },
    {
      title: 'Multi-Channel Sync',
      description: 'Synchronize inventory across online stores, physical locations, and marketplaces in real-time.',
    },
  ]

  return (
    <section id="benefits" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Inventory Pro?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Optimize your inventory management and reduce costs while improving customer satisfaction
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300"
            >
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-md bg-primary-600 text-white">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

