export default function Benefits() {
  const benefits = [
    {
      title: 'Increased Efficiency',
      description: 'Automate repetitive tasks and streamline workflows to save time and reduce errors.',
    },
    {
      title: 'Better Decision Making',
      description: 'Access real-time data and insights to make informed business decisions quickly.',
    },
    {
      title: 'Cost Reduction',
      description: 'Reduce operational costs by eliminating redundant processes and optimizing resources.',
    },
    {
      title: 'Scalability',
      description: 'Grow your business without worrying about outgrowing your ERP system.',
    },
    {
      title: 'Integration',
      description: 'Seamlessly integrate with your existing tools and third-party applications.',
    },
    {
      title: 'Mobile Access',
      description: 'Manage your business on the go with our responsive mobile-friendly interface.',
    },
  ]

  return (
    <section id="benefits" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Choose ERP Pro?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transform your business operations and achieve better results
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

