import { motion } from 'motion/react';
import { Target, Users, Zap, Heart } from 'lucide-react';

export const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower individuals to express their unique style through premium, customizable streetwear.',
    },
    {
      icon: Users,
      title: 'Community First',
      description: 'Building a global community of creative individuals who dare to stand out.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Leveraging cutting-edge technology to make custom design accessible to everyone.',
    },
    {
      icon: Heart,
      title: 'Quality',
      description: 'Using only the finest materials and printing techniques for products that last.',
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About <span className="text-[#10b981]">TeeCraft</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto">
            We're not just selling t-shirts. We're creating a platform for self-expression, 
            creativity, and individuality in the modern streetwear scene.
          </p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-400">
                <p>
                  TeeCraft was born from a simple idea: everyone deserves to wear something that 
                  truly represents who they are. In 2024, we set out to revolutionize the custom 
                  apparel industry by combining premium quality with user-friendly design tools.
                </p>
                <p>
                  What started as a small passion project has grown into a thriving community of 
                  creative individuals who use our platform to bring their designs to life. From 
                  minimalist logos to bold graphics, our customers create thousands of unique 
                  designs every month.
                </p>
                <p>
                  Today, we're proud to serve customers worldwide, delivering premium custom 
                  t-shirts that don't just look good—they make a statement.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-[#10b981] to-[#059669]">
                <img
                  src="https://images.unsplash.com/photo-1635650805015-2fa50682873a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                  alt="TeeCraft Story"
                  className="w-full h-full object-cover mix-blend-overlay opacity-50"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Values</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              These core principles guide everything we do at TeeCraft
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626] hover:border-[#10b981] transition-all duration-300"
              >
                <div className="bg-[#10b981]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-[#10b981]" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#10b981] to-[#059669] rounded-2xl p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-black mb-2">50K+</div>
              <div className="text-black/80">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-black mb-2">200K+</div>
              <div className="text-black/80">Designs Created</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-black mb-2">98%</div>
              <div className="text-black/80">Satisfaction Rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
