'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Crown,
  Drum,
  Shield,
  Users,
  Sparkles,
  Calendar,
  MapPin,
  HeartHandshake,
  Flame,
  Star,
  Music,
} from 'lucide-react';

const kajolaCards = [
  {
    id: 1,
    title: 'Historical Legacy',
    subtitle: 'Brine, Gold & Kiriji Wars',
    description:
      'Kajola-Ijesa traces its origin to the 13th century migration from Ile-Ife. Known as "Omo Obokun," the town is famed for the Iperindo gold deposits and its role in the 19th-century Kiriji Wars under Ogedengbe Agbogungboro.',
    icon: <Flame className="w-10 h-10 text-yellow-500" />,
  },
  {
    id: 2,
    title: 'Culture & Festivals',
    subtitle: 'Bata, Age Grades, Ifá',
    description:
      'Traditional life includes subtle tribal marks, age-grade systems, Ogun worship, and drumming. Bata and Gbedu rhythms guide ceremonies from naming to burials, while Ifá divination shapes daily decisions.',
    icon: <Music className="w-10 h-10 text-teal-500" />,
  },
  {
    id: 3,
    title: 'Monarchy & Governance',
    subtitle: 'Owa Obokun Reign',
    description:
      'HRM Oba Clement Adesuyi Haastrup, the 39th Owa Obokun, leads Kajola-Ijesa with consultative councils including Yeye Oba and Iyalode. Recent years have seen new chieftaincy titles and community land reforms.',
    icon: <Crown className="w-10 h-10 text-purple-500" />,
  },
  {
    id: 4,
    title: 'Festivals & Rites',
    subtitle: 'Iwude Ogun & New Yam',
    description:
      'Iwude Ogun festival celebrates the god of war with Bata drums, horses, and chiefs. The New Yam festival in Iloko-Ijesa and Agbeleku attracts visitors, emphasizing unity and blessings before feasting.',
    icon: <Drum className="w-10 h-10 text-red-500" />,
  },
  {
    id: 5,
    title: 'Community & Progress',
    subtitle: 'Osomaalo in Action',
    description:
      'Local initiatives like Agboluaje Kajola Foundation support farmers and youth projects. Residents actively work toward unity, security, and sustainable development in this gold-yam heartland.',
    icon: <Users className="w-10 h-10 text-yellow-500" />,
  },
  {
    id: 6,
    title: 'Landmarks & Economy',
    subtitle: 'Gold, Yams & Trade',
    description:
      'Iperindo gold fields drive local mining, while fertile lands produce abundant yams. Weekly markets connect Kajola-Ijesa with neighboring towns, fostering trade in crafts, palm oil, and traditional medicine.',
    icon: <Sparkles className="w-10 h-10 text-orange-500" />,
  },
];

export default function AboutKajola() {
  return (
    <section className="px-6 bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <motion.h1
          className="text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-700 to-red-700"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Kajola-Ijesa
        </motion.h1>
        <motion.p
          className="mt-4 text-xl md:text-2xl text-amber-800 dark:text-amber-300 font-medium italic"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Where Brine Meets Gold — <span className="font-bold">Omo Obokun</span>
        </motion.p>
        <motion.div
          className="mt-6 flex justify-center gap-3 flex-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className="px-5 py-1.5 bg-amber-600/25 rounded-full text-sm font-medium text-amber-900 dark:text-amber-200 border border-amber-400">
            Atakumosa West, Osun State
          </span>
          <span className="px-5 py-1.5 bg-orange-600/25 rounded-full text-sm font-medium text-orange-900 dark:text-orange-200 border border-orange-400">
            7.92°N, 4.42°E
          </span>
        </motion.div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {kajolaCards.map((card, idx) => (
          <motion.div
            key={card.id}
            className="p-8 bg-transparent dark:bg-slate-900 hover:shadow-2xl transition-shadow duration-500 flex flex-col"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: idx * 0.2, duration: 0.7 }}
          >
            <div className="mb-4">{card.icon}</div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{card.title}</h3>
            <p className="mt-1 text-sm text-amber-700 dark:text-amber-300 font-semibold">
              {card.subtitle}
            </p>
            <p className="mt-4 text-gray-700 dark:text-gray-300 flex-grow">{card.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-16 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
      </motion.div>
    </section>
  );
}