import React, { useState } from 'react';
import FloatingInfinity from './components/FloatingInfinity';
import { 
  Shield, 
  Layers, 
  FileText, 
  Users, 
  Headphones, 
  BookOpen,
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  Zap,
  Globe,
  TrendingUp,
  Calendar,
  Clock,
  User,
  Play,
  MessageCircle,
  Star,
  Download,
  Eye
} from 'lucide-react';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleCardClick = (card) => {
  if (card.link) {
    window.open(card.link, '_blank');        // external target (e.g. Telegram)
  } else {
    setCurrentPage(card.id);                 // navigate inside the app
  }
};


  const cardData = [
    {
      id: 'operators',
      title: 'Eigen Yappers',
      icon: Shield,
      image: 'https://ih1.redbubble.net/image.5310062219.0328/flat,750x,075,f-pad,750x1000,f8f8f8.jpg',
      gradient: 'from-[#000384] to-[#8484a4]',
      featured: true,
      stats: '847 Active'
    },
    {
      id: 'research',
      title: 'Learn about EIGEN',
      subtitle: 'Articles, threads & etc.',
      icon: FileText,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz0uJlcw4w7ybHgWjkjeeLEp4wTPlzvKCucw&s',
      description: 'Articles, threads & etc.',
      gradient: 'from-[#8484a4] to-[#000384]',
      stats: '10+ Resources'
    },
    {
      id: 'whitepaper',
      title: 'Whitepapers',
      subtitle: 'Technical Foundation',
      icon: BookOpen,
      image: 'https://pbs.twimg.com/media/GvQmHD3WgAABAXO.jpg',
      description: 'Highly suggested for devs',
      gradient: 'from-[#000384] via-[#8484a4] to-[#000384]',
      featured: true,
      stats: 'Latest'
    },
    {
      id: 'avs',
      title: 'AVS Ecosystem',
      subtitle: 'Powered Services',
      icon: Layers,
      image: 'https://images.mirror-media.xyz/publication-images/IjhmfAZXefeVcLQvVKsTd.png?height=837&width=1673',
      description: 'Autonomous Verfiable Services built on EigenCloud',
      gradient: 'from-[#8484a4] to-[#000384]',
      stats: '32+'
    },
    {
      id: 'podcasts',
      title: 'Podcasts',
      subtitle: 'Discussions & Insights',
      icon: Headphones,
      image: 'https://images.pexels.com/photos/7130560/pexels-photo-7130560.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      description: 'Listen to everything Eigen',
      gradient: 'from-[#000384] to-[#8484a4]',
      stats: '30+ Episodes'
    },
    

  {
    id: 'community',
    title: 'Community Hub',
    subtitle: 'Connect & Collaborate',
    icon: Users,
    image: 'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    gradient: 'from-[#8484a4] via-[#000384] to-[#8484a4]',
    stats: '500+ Members',
    link: 'https://t.me/+GafvsQ9k_dMwZWZl'   
  }
];




  const operatorData = [
    {
      name: 'Sreeram Kannan',
      type: 'Founder @EigenCloud',
      image: 'https://pbs.twimg.com/profile_images/1957594394892312577/dsAJIX9F_400x400.jpg',
    },
    {
      name: 'Nader Dabit',
      type: 'Devrel @EigenCloud',
      image: 'https://pbs.twimg.com/profile_images/1951619597695672321/c1FsysWP_400x400.jpg',
      
    },
    {
      name: 'Pratik',
      type: 'Marketing & community @EigenCloud',
     
      image: 'https://pbs.twimg.com/profile_images/1744800364539580416/LUed9AYh_400x400.jpg',
      
    },
    {
      name: 'Satyaki',
      type: 'Contributor @EigenTribe',
    
      image: 'https://pbs.twimg.com/profile_images/1720673971669237760/NA5Q3h-9_400x400.jpg',
    
    },
    {
      name: 'Parth',
      type: 'Contributor @EigenTribe',
    
      image: 'https://pbs.twimg.com/profile_images/1752641887830503424/bypc3JDC_400x400.jpg',
    
    },
     {
      name: 'Karan',
      type: 'Contributor @EigenTribe',
    
      image: 'https://pbs.twimg.com/profile_images/1865661787179474944/-pvEuVG9_400x400.jpg',
    
    },
    {
      name: 'Sambhav',
      type: 'Contributor @EigenTribe',
    
      image: 'https://pbs.twimg.com/profile_images/1897235632792932352/9pX2GZPW_400x400.jpg',
    
    },
    {
      name: 'Arghya',
      type: 'Contributor @EigenTribe',
    
      image: 'https://pbs.twimg.com/profile_images/1850083204298047488/KlTAaqS__400x400.jpg',
    
    },
    {
      name: 'Atanu',
      type: 'Contributor @EigenTribe',
    
      image: 'https://pbs.twimg.com/profile_images/1958415564025520128/HIPEMZJZ_400x400.jpg',
    
    },

  ];

  // put this near the top of the file
const researchPapers = [
  {
    title: 'What is EigenLayer?',
    image: 'https://pbs.twimg.com/media/GFQoCuvWUAEVtFD?format=jpg&name=large',
    link : 'https://x.com/0xNairolf/status/1753070722107478131'
  },
  {
    title: 'How Eigen accelerates Ethereum',
    image: 'https://pbs.twimg.com/media/Gx1c61hXAAAvHR8?format=jpg&name=large',
    link : 'https://x.com/satyaki44/status/1953822423821824180'
  },
  {
    title: 'How does EigenVerify work?',
    image: 'https://miro.medium.com/v2/resize:fit:1400/1*7uEuSdAaj37okpCcyCo2Zg.png',
    link : 'https://x.com/ArghyaChow14/status/1938590883940626801'
  },
];


  const whitepaperSections = [
  {
    title: 'EigenLayer Whitepaper',
    image: 'https://iq.wiki/cdn-cgi/image/width=1920,quality=70/https://ipfs.everipedia.org/ipfs/QmTFHqfakxRqf7AsA7pZJ5iQnRFXyRrFBbe2ASjocZc492',
    link : 'https://docs.eigencloud.xyz/assets/files/EigenLayer_WhitePaper-88c47923ca0319870c611decd6e562ad.pdf'
  },
  {
    title: 'EIGEN Token Whitepaper',
    image: 'https://blog.eigenfoundation.org/content/images/2024/04/lauch_blog1.png',
    link : 'https://docs.eigencloud.xyz/assets/files/EIGEN_Token_Whitepaper-0df8e17b7efa052fd2a22e1ade9c6f69.pdf'
  },
  {
    title: 'EigenCloud Whitepaper',
    image: 'https://pbs.twimg.com/profile_images/1934958751959691264/Jv5gu3hO_400x400.jpg',
    link : 'https://docs.eigencloud.xyz/assets/files/EigenCloud_Whitepaper-127a6743029d2c4858e7633196c47ea4.pdf'
  }
];

  const avsServices = [
  {
    name: 'EigenDA',
    tvl: '4.33M ETH',
    operators: 128,
    restakers: '133 k',
    description: 'Decentralized DA service built on EigenCloud',
    image: 'https://pbs.twimg.com/profile_images/1949921838898847744/8FnFXFxb_400x400.jpg',
    link : 'https://app.eigenlayer.xyz/avs/0x870679e138bcdf293b7ff14dd44b70fc97e12fc0/operator-set/4294967295'
  }
];


  const podcastEpisodes = [
  {
    title: 'The Future of AI x Blockchain with Sreeram Kannan',
    youtubeId: 'x8ngVJhJd-g',            
  },
  {
    title: 'How Puffer is turning Restaking into real yield',
    youtubeId: 'Z4RoArJV8jk',
  }
];

  const communityResources = [
    {
      title: 'EigenLayer Discord',
      type: 'Chat Community',
      members: '12.5k',
      activity: 'Very Active',
      description: 'Join daily discussions with developers, operators, and community members.',
      link: '#'
    },
    {
      title: 'Developer Forum',
      type: 'Technical Discussion',
      members: '3.2k',
      activity: 'Active',
      description: 'Technical discussions, Q&A, and development support.',
      link: '#'
    },
    {
      title: 'Operator Support Group',
      type: 'Operator Community',
      members: '847',
      activity: 'Active',
      description: 'Dedicated space for operator discussions and support.',
      link: '#'
    },
    {
      title: 'Research Collective',
      type: 'Academic Community',
      members: '456',
      activity: 'Moderate',
      description: 'Academic researchers and protocol theorists collaboration space.',
      link: '#'
    }
  ];

  const stats = [
    { label: 'Yappers', value: '500+', icon: TrendingUp },
    { label: 'Bounties', value: '5+', icon: Shield },
    { label: 'Builders', value: '100+', icon: Globe }
  ];

  const renderContentPage = (pageId: string, title: string, data: any[], renderItem: (item: any, index: number) => JSX.Element) => (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <button 
          onClick={() => setCurrentPage('home')}
          className="flex items-center space-x-2 text-[#000384] hover:text-[#8484a4] mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </button>
        
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-black mb-4">{title}</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-[#000384] to-[#8484a4] rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {data.map(renderItem)}
        </div>
      </div>
    </div>
  );

  if (currentPage === 'operators') {
    return renderContentPage('operators', 'Eigen Yappers', operatorData, (operator, index) => (
      <div key={index} className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg hover:border-[#8484a4] transition-all duration-300 group">
        <div className="flex items-start space-x-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-gray-100 group-hover:ring-[#8484a4] transition-all duration-300">
              <img src={operator.image} alt={operator.name} className="w-full h-full object-cover" />
            </div>
          
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-black mb-1">{operator.name}</h3>
            <p className="text-[#000384] text-sm font-medium mb-2">{operator.type}</p>
            <p className="text-[#8484a4] text-sm mb-4">{operator.description}</p>
          
          </div>
        </div>
      </div>
    ));
  }

  if (currentPage === 'research') {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <button
          onClick={() => setCurrentPage('home')}
          className="flex items-center space-x-2 text-[#000384] hover:text-[#8484a4] mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </button>

        <h1 className="text-5xl font-bold text-black mb-12">Research Hub</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {researchPapers.map((paper, idx) => (
            <a
              key={idx}
              href={paper.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl overflow-hidden h-80 cursor-pointer transform hover:scale-[1.03] transition-transform duration-300"
            >
              {/* background image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${paper.image})` }}
              />
              {/* dark overlay for readability */}
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors" />
              {/* text */}
              <div className="relative z-10 flex items-end h-full p-6">
                <h3 className="text-white text-2xl font-bold leading-snug">
                  {paper.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}


  if (currentPage === 'whitepaper') {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <button
          onClick={() => setCurrentPage('home')}
          className="flex items-center space-x-2 text-[#000384] hover:text-[#8484a4] mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </button>

        <h1 className="text-5xl font-bold text-black mb-12">Whitepapers</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whitepaperSections.map((doc, idx) => (
            <a
              key={idx}
              href={doc.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl overflow-hidden h-80 cursor-pointer transform hover:scale-[1.03] transition-transform duration-300"
            >
              {/* background */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${doc.image})` }}
              />
              {/* dark veil */}
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors" />
              {/* title */}
              <div className="relative z-10 flex items-end h-full p-6">
                <h3 className="text-white text-2xl font-bold leading-snug">
                  {doc.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}


  if (currentPage === 'avs') {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* back button */}
        <button
          onClick={() => setCurrentPage('home')}
          className="flex items-center space-x-2 text-[#000384] hover:text-[#8484a4] mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </button>

        <h1 className="text-5xl font-bold text-black mb-12">AVS Ecosystem</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {avsServices.map((svc, idx) => (
            <a
              key={idx}
              href={svc.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl bg-white p-6 border border-gray-200 hover:shadow-xl transition-shadow duration-300"
            >
              {/* header row */}
              <div className="flex items-start space-x-4 mb-4">
                {/* small logo box */}
                <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={svc.image}
                    alt={svc.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="text-xl font-bold text-black leading-snug">
                  {svc.name}
                </h3>
              </div>

              {/* description */}
              <p className="text-gray-600 text-sm mb-4">{svc.description}</p>

              {/* numbers */}
              <div className="space-y-1 text-sm">
                <p>
                  TVL:&nbsp;<strong>{svc.tvl}</strong>
                </p>
                <p>
                  Operators:&nbsp;<strong>{svc.operators}</strong>
                </p>
                <p>
                  Restakers:&nbsp;<strong>{svc.restakers}</strong>
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}


  /* --------------------------
   2. renderer (replace yours)
   -------------------------- */
if (currentPage === 'podcasts') {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <button
          onClick={() => setCurrentPage('home')}
          className="flex items-center space-x-2 text-[#000384] hover:text-[#8484a4] mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </button>

        <h1 className="text-5xl font-bold text-black mb-12">Podcasts</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {podcastEpisodes.map((ep, idx) => (
            <a
              key={idx}
              href={`https://www.youtube.com/watch?v=${ep.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl overflow-hidden cursor-pointer transform hover:scale-[1.03] transition-transform duration-300"
            >
              {/* thumbnail pulled straight from YouTube */}
              <img
                src={`https://i.ytimg.com/vi/${ep.youtubeId}/hqdefault.jpg`}
                alt={ep.title}
                className="w-full h-56 object-cover"
              />

              {/* title bar */}
              <div className="bg-white p-4">
                <h3 className="text-black font-semibold text-sm leading-snug">
                  {ep.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}


  if (currentPage === 'community') {
    return renderContentPage('community', 'Community Hub', communityResources, (resource, index) => (
      <div key={index} className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg hover:border-[#8484a4] transition-all duration-300">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-black mb-2">{resource.title}</h3>
            <p className="text-[#000384] text-sm font-medium mb-1">{resource.type}</p>
            <div className="flex items-center space-x-4 text-xs text-[#8484a4] mb-3">
              <span className="flex items-center space-x-1">
                <Users className="w-3 h-3" />
                <span>{resource.members} members</span>
              </span>
              <span className={`px-2 py-1 rounded-full ${resource.activity === 'Very Active' ? 'bg-green-100 text-green-800' : resource.activity === 'Active' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                {resource.activity}
              </span>
            </div>
          </div>
        </div>
        <p className="text-[#8484a4] text-sm mb-4">{resource.description}</p>
        <a href={resource.link} className="inline-flex items-center space-x-1 text-[#000384] hover:text-[#8484a4] text-sm font-medium transition-colors">
          <MessageCircle className="w-3 h-3" />
          <span>Join Community</span>
        </a>
      </div>
    ));
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-8 py-20">
        {/* Unique Header Design */}
        <div className="text-center mb-48 relative">
          {/* 3D Infinity Background */}
           <div className="absolute inset-0 -top-60 -bottom-50 opacity-90 pointer-events-none z-0">
    <FloatingInfinity 
      width="100%" 
      height="900px"
      autoRotate={true}
      mouseControl={false}
    />
  </div>
          
         <div className="inline-flex items-center justify-center mb-8 relative z-10">
  <div className="relative">
    <div className="w-20 h-20 bg-gradient-to-br from-[#000384] via-[#8484a4] to-[#000384] rounded-3xl flex items-center justify-center shadow-2xl transform rotate-3 overflow-hidden">
      <img 
        src="/logo.jpg" 
        alt="EigenTribe Logo" 
        className="w-12 h-12 object-contain transform -rotate-3"
      />
    </div>
   
  </div>
</div>

          
          <h1 className="relative text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#000384] via-black to-[#000384] mb-4 tracking-tight z-10 drop-shadow-lg">
            EigenTribe
          </h1>
          
          <div className="relative flex items-center justify-center space-x-3 mb-6 z-10 drop-shadow-md">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#8484a4]"></div>
            <p className="text-lg text-[#17499f] font-semibold tracking-widest uppercase">
           
            </p>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#8484a4]"></div>
          </div>
          
          <div className="relative inline-flex items-center space-x-2 px-4 py-2 bg-white/80 rounded-full border border-[#8484a4]/30 backdrop-blur-md z-10 shadow-lg">
            <span className="text-[#000384] font-medium">powered by</span>
            <span className="font-bold text-[#000384] decoration-[#8484a4]">Ethereum</span>
            <span className="text-xl">💙</span>
          </div>
        </div>

        {/* Asymmetric Grid Layout */}
        <div className="grid grid-cols-12 gap-6">
          {/* Large Featured Card */}
          <div 
            onClick={() => handleCardClick(cardData[0])}
            className="col-span-12 lg:col-span-8 bg-white rounded-3xl border-2 border-gray-100 overflow-hidden hover:shadow-2xl hover:border-[#8484a4]/30 transition-all duration-500 cursor-pointer group"
          >
            <div className="relative h-64 lg:h-80">
              <img 
                src={cardData[0].image} 
                alt={cardData[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{cardData[0].title}</h3>
                    <p className="text-white/80 text-sm">{cardData[0].description}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <ArrowRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Card */}
          <div className="col-span-12 lg:col-span-4 bg-gradient-to-br from-[#000384] to-[#8484a4] rounded-3xl p-6 text-white">
            <h3 className="text-lg font-semibold mb-6">Network Stats</h3>
            <div className="space-y-4">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <stat.icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm text-white/80">{stat.label}</span>
                  </div>
                  <span className="font-bold text-lg">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Medium Cards */}
          {cardData.slice(1, 3).map((card, index) => (
            <div 
              key={card.id}
              onClick={() => handleCardClick(card)}
              className="col-span-12 md:col-span-6 bg-white rounded-3xl border border-gray-200 overflow-hidden hover:shadow-xl hover:border-[#8484a4]/30 transition-all duration-500 cursor-pointer group"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#000384] to-[#8484a4] rounded-xl flex items-center justify-center">
                      <card.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-black">{card.title}</h3>
                      <p className="text-xs text-[#8484a4]">{card.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#000384] font-medium bg-[#000384]/10 px-2 py-1 rounded-full">
                    {card.stats}
                  </span>
                </div>
                <div className="relative h-32 mb-4 rounded-2xl overflow-hidden">
                  <img 
                    src={card.image} 
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <p className="text-[#8484a4] text-sm">{card.description}</p>
              </div>
            </div>
          ))}

          {/* Small Cards */}
          {cardData.slice(3).map((card, index) => (
            <div 
              key={card.id}
              onClick={() => handleCardClick(card)}
              className="col-span-12 md:col-span-6 lg:col-span-4 bg-white rounded-3xl border border-gray-200 p-6 hover:shadow-xl hover:border-[#8484a4]/30 transition-all duration-500 cursor-pointer group"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-[#000384] to-[#8484a4] rounded-2xl flex items-center justify-center">
                  <card.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-black text-sm">{card.title}</h3>
                  <p className="text-xs text-[#8484a4]">{card.subtitle}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#8484a4] group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="relative h-24 mb-3 rounded-xl overflow-hidden">
                <img 
                  src={card.image} 
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <p className="text-[#8484a4] text-xs leading-relaxed">{card.description}</p>
              <div className="mt-3 text-xs text-[#000384] font-medium">{card.stats}</div>
            </div>
          ))}
        </div>

        {/* Enhanced Footer */}
        <div className="text-center mt-24 pt-12 border-t border-gray-200">
          <div className="flex items-center justify-center space-x-8 mb-6">
            <div className="w-3 h-3 bg-[#000384] rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-[#8484a4] rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <div className="w-4 h-4 bg-gradient-to-r from-[#000384] to-[#8484a4] rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="w-2 h-2 bg-[#8484a4] rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
            <div className="w-3 h-3 bg-[#000384] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>
          <p className="text-[#8484a4] text-sm">
            © 2025 EigenTribe
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;