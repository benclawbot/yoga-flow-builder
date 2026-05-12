export type Category = 
  | 'standing'
  | 'seated'
  | 'supine'
  | 'prone'
  | 'balancing'
  | 'inversions'
  | 'twists'
  | 'bends'
  | 'hip_openers'
  | 'restorative';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface PostureDetail {
  pronunciation: string;
  breath: string;
  modifications: string[];
  variations: string[];
  focusPoints: string[];
}

export interface Posture {
  id: string;
  name: string;
  sanskrit: string;
  category: Category;
  difficulty: Difficulty;
  muscles: string[];
  benefits: string[];
  contraindications: string[];
  duration: number;
  image: string;
  color: string;
  details?: PostureDetail;
}

export const categories: { value: Category; label: string; emoji: string }[] = [
  { value: 'standing', label: 'Standing', emoji: '🧍' },
  { value: 'seated', label: 'Seated', emoji: '🧘' },
  { value: 'supine', label: 'Supine', emoji: '😌' },
  { value: 'prone', label: 'Prone', emoji: '🙃' },
  { value: 'balancing', label: 'Balancing', emoji: '🦶' },
  { value: 'inversions', label: 'Inversions', emoji: '🙆' },
  { value: 'twists', label: 'Twists', emoji: '🔄' },
  { value: 'bends', label: 'Bends', emoji: '🌙' },
  { value: 'hip_openers', label: 'Hip Openers', emoji: '🦵' },
  { value: 'restorative', label: 'Restorative', emoji: '😴' },
];

export const postures: Posture[] = [
  // Standing
  {
    id: 'mountain',
    name: 'Mountain Pose',
    sanskrit: 'Tadasana',
    category: 'standing',
    difficulty: 'beginner',
    muscles: ['quadriceps', 'core', 'posture'],
    benefits: ['Improves posture', 'Strengthens thighs', 'Grounds energy'],
    contraindications: ['Low blood pressure', 'Headache'],
    duration: 30,
    image: '🧘',
    color: 'from-green-400 to-emerald-500',
    details: {
      pronunciation: 'tah-DAHS-ah-nah',
      breath: 'Breathe deeply, grounding through all four corners of feet',
      modifications: ['Stand with feet hip-width apart', 'Stand against a wall', 'Place hands on hips'],
      variations: ['Arms overhead', 'Hands in prayer at heart', 'Wide stance mountain'],
      focusPoints: ['Root down through feet', 'Engage thighs', 'Lengthen spine', 'Relax shoulders']
    }
  },
  {
    id: 'warrior-1',
    name: 'Warrior I',
    sanskrit: 'Virabhadrasana I',
    category: 'standing',
    difficulty: 'beginner',
    muscles: ['quadriceps', 'glutes', 'shoulders'],
    benefits: ['Strengthens legs', 'Opens hips', 'Builds focus'],
    contraindications: ['High blood pressure', 'Heart problems'],
    duration: 45,
    image: '⚔️',
    color: 'from-orange-400 to-red-500',
    details: {
      pronunciation: 'veer-ah-bah-DRAHS-ah-nah',
      breath: 'Inhale to reach arms overhead, exhale to sink into lunge',
      modifications: ['Shorten stance', 'Hands on hips', 'No back heel lift'],
      variations: ['Arms parallel', 'Arms in prayer', 'Side body reach'],
      focusPoints: ['Square hips forward', 'Ground through back heel', 'Reach tall through spine']
    }
  },
  {
    id: 'warrior-2',
    name: 'Warrior II',
    sanskrit: 'Virabhadrasana II',
    category: 'standing',
    difficulty: 'beginner',
    muscles: ['quadriceps', 'hips', 'arms'],
    benefits: ['Builds stamina', 'Opens hips', 'Strengthens legs'],
    contraindications: ['High blood pressure', 'Neck problems'],
    duration: 45,
    image: '🏹',
    color: 'from-orange-500 to-amber-500',
    details: {
      pronunciation: 'veer-ah-bah-DRAHS-ah-nah',
      breath: 'Steady breathing, gaze fixed over front fingers',
      modifications: ['Shorten stance', 'Hands on hips', 'Look forward'],
      variations: ['Peaceful warrior (backbend)', 'Reverse warrior', 'Lean forward'],
      focusPoints: ['Bend front knee over ankle', 'Open hips to side', 'Relax shoulders from ears']
    }
  },
  {
    id: 'warrior-3',
    name: 'Warrior III',
    sanskrit: 'Virabhadrasana III',
    category: 'balancing',
    difficulty: 'intermediate',
    muscles: ['hamstrings', 'core', 'back'],
    benefits: ['Improves balance', 'Strengthens back', 'Tones abdomen'],
    contraindications: ['High blood pressure'],
    duration: 30,
    image: '✈️',
    color: 'from-blue-400 to-cyan-500',
    details: {
      pronunciation: 'veer-ah-bah-DRAHS-ah-nah',
      breath: 'Inhale to extend, exhale to square hips',
      modifications: ['Hands on blocks or wall', 'Lower lifted leg', 'Back heel on floor'],
      variations: ['Hands at heart', 'Arms forward', 'Twisted warrior III'],
      focusPoints: ['Hips level', 'Flex back foot', 'Reach through heel']
    }
  },
  {
    id: 'triangle',
    name: 'Triangle Pose',
    sanskrit: 'Trikonasana',
    category: 'standing',
    difficulty: 'beginner',
    muscles: ['hamstrings', 'obliques', 'hips'],
    benefits: ['Stretches legs', 'Opens chest', 'Relieves stress'],
    contraindications: ['Low blood pressure', 'Diarrhea'],
    duration: 45,
    image: '📐',
    color: 'from-purple-400 to-violet-500',
    details: {
      pronunciation: 'tree-koh-NAH-sah-nah',
      breath: 'Breathe into the open side of chest',
      modifications: ['Hand to shin or block', 'Shorten stance', 'Wall support'],
      variations: ['Bound triangle', 'Revolved triangle', 'Leg up on block'],
      focusPoints: ['Long spine', 'Open chest', 'Ground both feet']
    }
  },
  {
    id: 'chair',
    name: 'Chair Pose',
    sanskrit: 'Utkatasana',
    category: 'standing',
    difficulty: 'beginner',
    muscles: ['quadriceps', 'glutes', 'core'],
    benefits: ['Strengthens thighs', 'Tones shoulders', 'Stimulates heart'],
    contraindications: ['Headache', 'Insomnia', 'Low blood pressure'],
    duration: 30,
    image: '🪑',
    color: 'from-rose-400 to-pink-500',
    details: {
      pronunciation: 'OOT-kah-TAHS-ah-nah',
      breath: 'Steady breath, lift chest as you sink',
      modifications: ['Feet hip-width', 'Arms lower', 'Back against wall'],
      variations: ['Arms up', 'Arms in prayer', 'Twisted chair'],
      focusPoints: ['Weight in heels', 'Knees over ankles', 'Lengthen tailbone']
    }
  },
  {
    id: 'forward-fold',
    name: 'Forward Fold',
    sanskrit: 'Uttanasana',
    category: 'bends',
    difficulty: 'beginner',
    muscles: ['hamstrings', 'calves', 'back'],
    benefits: ['Calms mind', 'Stretches spine', 'Relieves stress'],
    contraindications: ['Back injury'],
    duration: 45,
    image: '🙇',
    color: 'from-teal-400 to-green-500',
    details: {
      pronunciation: 'OOT-tan-AHS-ah-nah',
      breath: 'Exhale to fold, inhale to lengthen spine halfway',
      modifications: ['Bend knees', 'Hands on shins or blocks', 'Fold with flat back'],
      variations: ['Halfway lift', 'Wide-legged fold', 'Forward fold with clasp'],
      focusPoints: ['Soften knees', 'Relax head', 'Let gravity do the work']
    }
  },
  {
    id: 'half-moon',
    name: 'Half Moon',
    sanskrit: 'Ardha Chandrasana',
    category: 'balancing',
    difficulty: 'intermediate',
    muscles: ['obliques', 'hamstrings', 'core'],
    benefits: ['Improves balance', 'Strengthens legs', 'Opens hips'],
    contraindications: ['Low blood pressure', 'Headache', 'Diarrhea'],
    duration: 30,
    image: '🌙',
    color: 'from-yellow-400 to-amber-500',
    details: {
      pronunciation: 'are-dah chan-DRAHS-ah-nah',
      breath: 'Steady breath, gaze fixed on floor or lifted hand',
      modifications: ['Use block under bottom hand', 'Back against wall', 'Free leg on floor'],
      variations: ['Bow in half moon', 'Revolved half moon', 'Bound half moon'],
      focusPoints: ['Stack hips', 'Flex lifted foot', 'Reach through top leg']
    }
  },
  // Seated
  {
    id: 'easy-pose',
    name: 'Easy Pose',
    sanskrit: 'Sukhasana',
    category: 'seated',
    difficulty: 'beginner',
    muscles: ['hips', 'ankles', 'knees'],
    benefits: ['Calms mind', 'Opens hips', 'Grounds energy'],
    contraindications: ['Knee injury'],
    duration: 60,
    image: '🦿',
    color: 'from-indigo-400 to-blue-500',
    details: {
      pronunciation: 'soo-KAH-sah-nah',
      breath: 'Deep diaphragmatic breathing, relax on each exhale',
      modifications: ['Sit on blanket or block', 'Support knees with blocks', 'Recline slightly'],
      variations: ['Easy with eagle arms', 'Half lotus', 'Staff pose with crossed legs'],
      focusPoints: ['Sit on sit bones', 'Lengthen spine', 'Relax hands on knees']
    }
  },
  {
    id: 'staff',
    name: 'Staff Pose',
    sanskrit: 'Dandasana',
    category: 'seated',
    difficulty: 'beginner',
    muscles: ['back', 'core', 'legs'],
    benefits: ['Strengthens back', 'Improves posture', 'Stretches legs'],
    contraindications: ['Wrist injury'],
    duration: 30,
    image: '🦯',
    color: 'from-slate-400 to-gray-500',
    details: {
      pronunciation: 'don-DAHS-ah-nah',
      breath: 'Inhale to lengthen spine, exhale to ground',
      modifications: ['Sit on blanket', 'Bend knees slightly', 'Hands behind hips'],
      variations: ['With strap around feet', 'One leg bent', 'Twisted staff'],
      focusPoints: ['Flex feet', 'Press through hands', 'Lift chest']
    }
  },
  {
    id: 'seated-forward',
    name: 'Seated Forward Bend',
    sanskrit: 'Paschimottanasana',
    category: 'seated',
    difficulty: 'beginner',
    muscles: ['hamstrings', 'back', 'spine'],
    benefits: ['Calms nervous system', 'Stretches spine', 'Relieves stress'],
    contraindications: ['Back injury', 'Asthma', 'Diarrhea'],
    duration: 60,
    image: '🐛',
    color: 'from-cyan-400 to-teal-500',
    details: {
      pronunciation: 'POSH-ee-moh-tan-AHS-ah-nah',
      breath: 'Inhale to lengthen spine, exhale to fold deeper',
      modifications: ['Bend knees', 'Use strap', 'Sit on blanket'],
      variations: ['One leg extended', 'Head on block', 'Bound forward fold'],
      focusPoints: ['Lead with chest', 'Relax shoulders', 'Fold from hips']
    }
  },
  {
    id: 'bound-angle',
    name: 'Bound Angle Pose',
    sanskrit: 'Baddha Konasana',
    category: 'hip_openers',
    difficulty: 'beginner',
    muscles: ['inner thighs', 'hips', 'groin'],
    benefits: ['Opens hips', 'Stimulates organs', 'Soothes menstrual discomfort'],
    contraindications: ['Groin injury', 'Knee injury'],
    duration: 60,
    image: '🦋',
    color: 'from-fuchsia-400 to-pink-500',
    details: {
      pronunciation: 'BAH-dah cone-AHS-ah-nah',
      breath: 'Breathe into hips, soften on each exhale',
      modifications: ['Blocks under knees', 'Recline back', 'Sit on blanket'],
      variations: ['Forward fold', 'Twisted bound angle', 'Supine version'],
      focusPoints: ['Foot to heel', 'Open knees', 'Lengthen spine']
    }
  },
  {
    id: 'hero',
    name: 'Hero Pose',
    sanskrit: 'Virasana',
    category: 'seated',
    difficulty: 'intermediate',
    muscles: ['quadriceps', 'ankles', 'knees'],
    benefits: ['Stretches thighs', 'Improves digestion', 'Reduces leg swelling'],
    contraindications: ['Knee problems', 'Ankle injury'],
    duration: 60,
    image: '🦸',
    color: 'from-amber-400 to-orange-500',
    details: {
      pronunciation: 'veer-AHS-ah-nah',
      breath: 'Steady breath, relax tension in knees',
      modifications: ['Sit on block between ankles', 'Blanket under knees', 'Recline on blocks'],
      variations: ['Reclining hero', 'Eagle legs hero', 'Wide-legged seated'],
      focusPoints: ['Sit evenly on sit bones', 'Press tops of feet down', 'Draw thighs together']
    }
  },
  {
    id: 'fire-log',
    name: 'Fire Log Pose',
    sanskrit: 'Agnistambhasana',
    category: 'hip_openers',
    difficulty: 'intermediate',
    muscles: ['hips', 'glutes', 'lower back'],
    benefits: ['Deep hip opener', 'Calms mind', 'Reduces anxiety'],
    contraindications: ['Knee injury', 'Ankle injury'],
    duration: 60,
    image: '🔥',
    color: 'from-red-400 to-orange-500',
    details: {
      pronunciation: 'ag-nee-stahm-BAHS-ah-nah',
      breath: 'Breathe into the hip crease, release tension on exhale',
      modifications: ['Blocks under top knee/thigh', 'Sit on blanket', 'Keep ankles flexed'],
      variations: ['Seated forward fold', 'Twisted fire log', 'Figure four stretch'],
      focusPoints: ['Stack shins parallel to floor', 'Flex both feet', 'Square chest forward']
    }
  },
  // Supine
  {
    id: 'corpse',
    name: 'Corpse Pose',
    sanskrit: 'Savasana',
    category: 'restorative',
    difficulty: 'beginner',
    muscles: ['full body relaxation'],
    benefits: ['Deep relaxation', 'Reduces stress', 'Lowers blood pressure'],
    contraindications: ['Back injury (modify)'],
    duration: 300,
    image: '😇',
    color: 'from-sky-400 to-blue-500',
    details: {
      pronunciation: 'shah-VAHS-ah-nah',
      breath: 'Natural breath, let it slow and deepen',
      modifications: ['Bolster under knees', 'Blanket under head', 'Eye pillow'],
      variations: ['With bolster', 'Legs up wall', 'Contracted pose first'],
      focusPoints: ['Release all effort', 'Let go of tension', 'Observe without judging']
    }
  },
  {
    id: 'bridge',
    name: 'Bridge Pose',
    sanskrit: 'Setu Bandhasana',
    category: 'supine',
    difficulty: 'beginner',
    muscles: ['glutes', 'back', 'hamstrings'],
    benefits: ['Strengthens back', 'Opens chest', 'Calms brain'],
    contraindications: ['Neck injury'],
    duration: 45,
    image: '🌉',
    color: 'from-violet-400 to-purple-500',
    details: {
      pronunciation: 'SET-too ban-DAHS-ah-nah',
      breath: 'Inhale to lift, exhale to hold or release',
      modifications: ['Block under sacrum', 'Feet hip-width', 'Hands by ears'],
      variations: ['One leg bridge', 'Bridge with strap', 'Full wheel'],
      focusPoints: ['Feet parallel', 'Press through feet', 'Roll shoulders under']
    }
  },
  {
    id: 'happy-baby',
    name: 'Happy Baby',
    sanskrit: 'Ananda Balasana',
    category: 'supine',
    difficulty: 'beginner',
    muscles: ['inner groin', 'spine', 'hips'],
    benefits: ['Opens hips', 'Releases lower back', 'Calms mind'],
    contraindications: ['Pregnancy', 'Knee injury'],
    duration: 60,
    image: '👶',
    color: 'from-yellow-300 to-amber-400',
    details: {
      pronunciation: 'ah-NAHN-dah bah-LAHS-ah-nah',
      breath: 'Rock gently side to side, breathe into lower back',
      modifications: ['Strap around feet', 'Hold shins', 'One leg at a time'],
      variations: ['Grab outer feet', 'Grab ankles', 'Rock side to side'],
      focusPoints: ['Tailbone on floor', 'Knees toward armpits', 'Relax neck']
    }
  },
  {
    id: 'reclined-twist',
    name: 'Reclined Twist',
    sanskrit: 'Supta Matsyendrasana',
    category: 'twists',
    difficulty: 'beginner',
    muscles: ['obliques', 'spine', 'hips'],
    benefits: ['Detoxifies', 'Stretches spine', 'Aids digestion'],
    contraindications: ['Spine injury'],
    duration: 60,
    image: '🔁',
    color: 'from-emerald-400 to-green-500',
    details: {
      pronunciation: 'SOUP-tah MOTS-yen-DRAHS-ah-nah',
      breath: 'Exhale into the twist, breathe into any tension',
      modifications: ['Blanket under knee', 'Block between knees', 'Both knees to chest'],
      variations: ['Eagle legs twist', 'Happy baby twist', 'Figure four twist'],
      focusPoints: ['Hips stay level', 'Open chest', 'Relax shoulders']
    }
  },
  {
    id: 'legs-up-wall',
    name: 'Legs Up The Wall',
    sanskrit: 'Viparita Karani',
    category: 'restorative',
    difficulty: 'beginner',
    muscles: ['legs', 'lower back', 'nervous system'],
    benefits: ['Reduces swelling', 'Calms nervous system', 'Relieves tired legs'],
    contraindications: ['Glaucoma', 'Serious neck problems'],
    duration: 180,
    image: '🦵',
    color: 'from-blue-300 to-indigo-400',
    details: {
      pronunciation: 'vip-par-ee-tah car-AHN-ee',
      breath: 'Slow, deep breaths, let body soften',
      modifications: ['Bolster under hips', 'Bent knees', 'Turn feet out'],
      variations: ['With strap', 'Legs wide', 'With block under sacrum'],
      focusPoints: ['Scoot hips close to wall', 'Relax arms out', 'Close eyes']
    }
  },
  {
    id: 'wind-relieving',
    name: 'Wind-Relieving Pose',
    sanskrit: 'Pavanamuktasana',
    category: 'supine',
    difficulty: 'beginner',
    muscles: ['lower back', 'hips', 'digestive system'],
    benefits: ['Aids digestion', 'Releases gas', 'Stretches lower back'],
    contraindications: ['Pregnancy', 'Neck injury'],
    duration: 45,
    image: '💨',
    color: 'from-green-300 to-teal-400',
    details: {
      pronunciation: 'PAH-van-ah-mook-TAHS-ah-nah',
      breath: 'Inhale to hug knee, exhale to press knee',
      modifications: ['One leg at a time', 'Head on block', 'Arms holding shin'],
      variations: ['Both knees', 'With eagle arms', 'Rock side to side'],
      focusPoints: ['Press lower back down', 'Relax shoulders', 'Rock gently']
    }
  },
  // Prone
  {
    id: 'cobra',
    name: 'Cobra Pose',
    sanskrit: 'Bhujangasana',
    category: 'prone',
    difficulty: 'beginner',
    muscles: ['back', 'abdomen', 'chest'],
    benefits: ['Strengthens spine', 'Opens chest', 'Elevates mood'],
    contraindications: ['Back injury', 'Carpal tunnel', 'Pregnancy'],
    duration: 30,
    image: '🐍',
    color: 'from-lime-400 to-green-500',
    details: {
      pronunciation: 'boo-jang-GAHS-ah-nah',
      breath: 'Inhale to lift, keep slight bend in elbows',
      modifications: ['Baby cobra (hands forward)', 'Forearms down', 'Lower chest lift'],
      variations: ['Sphinx', 'Upward facing dog', 'Locust'],
      focusPoints: ['Lengthen through crown', 'Press tops of feet down', 'Lift through chest']
    }
  },
  {
    id: 'upward-dog',
    name: 'Upward Facing Dog',
    sanskrit: 'Urdhva Mukha Svanasana',
    category: 'prone',
    difficulty: 'intermediate',
    muscles: ['back', 'arms', 'wrists'],
    benefits: ['Strengthens spine', 'Opens chest', 'Improves posture'],
    contraindications: ['Back injury', 'Carpal tunnel', 'Pregnancy'],
    duration: 30,
    image: '🐕',
    color: 'from-orange-300 to-red-400',
    details: {
      pronunciation: 'OORD-vah MOO-kah shvon-AHS-ah-nah',
      breath: 'Inhale to lift, keep thighs off floor',
      modifications: ['Cobra pose instead', 'Forearms on blocks', 'Lower thighs down'],
      variations: ['Baby cobra', 'Sphinx', 'Three-limbed downward dog'],
      focusPoints: ['Thighs lift', 'Shoulders back', 'Top of feet pressing down']
    }
  },
  {
    id: 'locust',
    name: 'Locust Pose',
    sanskrit: 'Salabhasana',
    category: 'prone',
    difficulty: 'intermediate',
    muscles: ['back', 'glutes', 'legs'],
    benefits: ['Strengthens back muscles', 'Improves posture', 'Stretches shoulders'],
    contraindications: ['Headache', 'Serious back injury'],
    duration: 30,
    image: '🦗',
    color: 'from-green-400 to-emerald-500',
    details: {
      pronunciation: 'sha-la-BAHS-ah-nah',
      breath: 'Exhale to lift, inhale to hold',
      modifications: ['Lift one leg', 'Arms alongside body', 'Shorter hold'],
      variations: ['One leg at a time', 'Arms forward', 'Full locust with limbs'],
      focusPoints: ['Reach through fingertips', 'Lift legs evenly', 'Gaze forward']
    }
  },
  {
    id: 'bow',
    name: 'Bow Pose',
    sanskrit: 'Dhanurasana',
    category: 'prone',
    difficulty: 'intermediate',
    muscles: ['back', 'chest', 'legs'],
    benefits: ['Stretches entire front body', 'Strengthens back', 'Opens chest'],
    contraindications: ['High or low blood pressure', 'Insomnia', 'Back injury'],
    duration: 30,
    image: '🏹',
    color: 'from-pink-400 to-rose-500',
    details: {
      pronunciation: 'don-your-AHS-ah-nah',
      breath: 'Inhale to lift, breathe into belly',
      modifications: ['Use strap around ankles', 'Half bow', 'Only lift chest'],
      variations: ['One leg at a time', 'Rocking bow', 'Supta bow'],
      focusPoints: ['Kick into hands', 'Rock forward and back', 'Keep knees hip-width']
    }
  },
  {
    id: 'sphinx',
    name: 'Sphinx Pose',
    sanskrit: 'Salamba Bhujangasana',
    category: 'prone',
    difficulty: 'beginner',
    muscles: ['back', 'core', 'chest'],
    benefits: ['Strengthens spine', 'Opens chest', 'Therapeutic for fatigue'],
    contraindications: ['Back injury', 'Pregnancy'],
    duration: 60,
    image: '🦁',
    color: 'from-amber-400 to-yellow-500',
    details: {
      pronunciation: 'sah-LOM-bah boo-jang-GAHS-ah-nah',
      breath: 'Deep, steady breaths, relax on each exhale',
      modifications: ['Lower to forearms', 'Blanket under hips', 'Head on stacked hands'],
      variations: ['Seal pose (full extension)', 'Baby cobra', 'Side-lying sphinx'],
      focusPoints: ['Press forearms down', 'Draw shoulders back', 'Long spine']
    }
  },
  // Hip Openers
  {
    id: 'pigeon',
    name: 'Pigeon Pose',
    sanskrit: 'Eka Pada Rajakapotasana',
    category: 'hip_openers',
    difficulty: 'intermediate',
    muscles: ['hips', 'glutes', 'groin'],
    benefits: ['Deep hip opener', 'Releases stored emotions', 'Stretches hip flexors'],
    contraindications: ['Knee injury', 'Sacroiliac issues'],
    duration: 90,
    image: '🐦',
    color: 'from-rose-300 to-pink-400',
    details: {
      pronunciation: 'EH-kah PAH-dah rah-JAH-kah-poe-TAHS-ah-nah',
      breath: 'Breathe into hip, soften tension on exhale',
      modifications: ['Figure four on back', 'Block under hip', 'Reclining pigeon'],
      variations: ['King pigeon (backbend)', 'Sleeping pigeon', 'Forward fold pigeon'],
      focusPoints: ['Square hips', 'Tuck front foot', 'Relax shoulders']
    }
  },
  {
    id: 'frog',
    name: 'Frog Pose',
    sanskrit: 'Mandukasana',
    category: 'hip_openers',
    difficulty: 'advanced',
    muscles: ['inner thighs', 'hips', 'groin'],
    benefits: ['Opens hips dramatically', 'Stretches inner thighs', 'Prepares for splits'],
    contraindications: ['Groin injury', 'Knee injury'],
    duration: 120,
    image: '🐸',
    color: 'from-green-300 to-lime-400',
    details: {
      pronunciation: 'mon-doo-KAHS-ah-nah',
      breath: 'Slow, steady breaths, hip flexors may release with patience',
      modifications: ['Blocks under knees', 'Blanket on hips', 'Lower to forearms'],
      variations: ['Supported frog', 'Rocking frog', 'Half frog'],
      focusPoints: ['Knees track over ankles', 'Press hips back', 'Inner rotation of thighs']
    }
  },
  {
    id: 'lizard',
    name: 'Lizard Pose',
    sanskrit: 'Utthan Pristhasana',
    category: 'hip_openers',
    difficulty: 'intermediate',
    muscles: ['hip flexors', 'inner thighs', 'quadriceps'],
    benefits: ['Deep hip opener', 'Stretches hip flexors', 'Opens chest'],
    contraindications: ['Knee injury', 'Wrist injury'],
    duration: 60,
    image: '🦎',
    color: 'from-teal-300 to-cyan-400',
    details: {
      pronunciation: 'OOT-tan prish-TAHS-ah-nah',
      breath: 'Breathe into hip flexor, release on exhale',
      modifications: ['Block under hands', 'Forearms down', 'Half lizard'],
      variations: ['Lizard with twist', 'Lizard with quad stretch', 'Low lunge'],
      focusPoints: ['Front knee over ankle', 'Back heel lifts', 'Lower back long']
    }
  },
  // Twists
  {
    id: 'seated-twist',
    name: 'Seated Spinal Twist',
    sanskrit: 'Ardha Matsyendrasana',
    category: 'twists',
    difficulty: 'beginner',
    muscles: ['spine', 'obliques', 'hips'],
    benefits: ['Detoxifies', 'Increases flexibility', 'Aids digestion'],
    contraindications: ['Spine injury', 'Pregnancy'],
    duration: 60,
    image: '🔄',
    color: 'from-purple-300 to-violet-400',
    details: {
      pronunciation: 'are-dah MOT-see-en-DRAHS-ah-nah',
      breath: 'Inhale to lengthen, exhale to twist deeper',
      modifications: ['Strap around foot', 'Sit on blanket', 'Only chest twist'],
      variations: ['Revolved side angle', 'Revolved triangle', 'Supine twist'],
      focusPoints: ['Lengthen before twisting', 'Both sit bones grounded', 'Heart faces forward']
    }
  },
  {
    id: 'revolved-triangle',
    name: 'Revolved Triangle',
    sanskrit: 'Parivrtta Trikonasana',
    category: 'twists',
    difficulty: 'intermediate',
    muscles: ['obliques', 'hamstrings', 'spine'],
    benefits: ['Improves balance', 'Stretches hamstrings', 'Detoxifies'],
    contraindications: ['Low blood pressure', 'Spine injury', 'Diarrhea'],
    duration: 45,
    image: '🔃',
    color: 'from-cyan-400 to-blue-500',
    details: {
      pronunciation: 'par-ee-VRIT-tah tree-koh-NAH-sah-nah',
      breath: 'Inhale to lengthen, exhale to twist',
      modifications: ['Block under hand', 'Shorter stance', 'Hand to shin'],
      variations: ['Revolved half moon', 'Revolved side angle', 'Revolved chair'],
      focusPoints: ['Square hips', 'Top shoulder back', 'Hinge from hips']
    }
  },
  // Inversions
  {
    id: 'downward-dog',
    name: 'Downward Facing Dog',
    sanskrit: 'Adho Mukha Svanasana',
    category: 'inversions',
    difficulty: 'beginner',
    muscles: ['shoulders', 'hamstrings', 'calves', 'arms'],
    benefits: ['Energizes body', 'Stretches shoulders', 'Strengthens arms'],
    contraindications: ['Carpal tunnel', 'High blood pressure', 'Late pregnancy'],
    duration: 45,
    image: '🐕‍🦺',
    color: 'from-blue-400 to-indigo-500',
    details: {
      pronunciation: 'AH-doh MOO-kah shvon-AHS-ah-nah',
      breath: 'Steady breath, melt chest toward thighs',
      modifications: ['Bend knees', 'Hands on blocks', 'Walk feet wider'],
      variations: ['Three-legged dog', 'Puppy dog', 'Lifted hands'],
      focusPoints: ['Spread fingers wide', 'Hips high', 'Heels toward floor']
    }
  },
  {
    id: 'dolphin',
    name: 'Dolphin Pose',
    sanskrit: 'Ardha Pincha Mayurasana',
    category: 'inversions',
    difficulty: 'intermediate',
    muscles: ['shoulders', 'core', 'arms'],
    benefits: ['Builds shoulder strength', 'Prepares for headstand', 'Calms brain'],
    contraindications: ['Neck injury', 'High blood pressure'],
    duration: 45,
    image: '🐬',
    color: 'from-sky-300 to-blue-400',
    details: {
      pronunciation: 'ARE-dah pin-cha my-your-AHS-ah-nah',
      breath: 'Steady breath, relax head',
      modifications: ['Forearms on block', 'Walk feet in', 'Block between shoulders'],
      variations: ['Dolphin with leg lift', 'Dolphin with twist', 'Dolphin plank'],
      focusPoints: ['Forearms parallel', 'Shoulders over elbows', 'Core engaged']
    }
  },
  {
    id: 'shoulder-stand',
    name: 'Shoulder Stand',
    sanskrit: 'Sarvangasana',
    category: 'inversions',
    difficulty: 'advanced',
    muscles: ['shoulders', 'core', 'neck'],
    benefits: ['Calms nervous system', 'Stimulates thyroid', 'Improves circulation'],
    contraindications: ['Neck injury', 'High blood pressure', 'Menstruation'],
    duration: 120,
    image: '🦵',
    color: 'from-indigo-400 to-blue-500',
    details: {
      pronunciation: 'sar-van-GAHS-ah-nah',
      breath: 'Normal breath, focus on relaxation',
      modifications: ['Blankets under shoulders', 'Legs up wall instead', 'Halasana (plow)'],
      variations: ['Supported shoulder stand', 'Plow pose', 'Legs on chair'],
      focusPoints: ['Weight on shoulders, not neck', 'Elbows shoulder-width', 'Hips over shoulders']
    }
  },
  {
    id: 'headstand',
    name: 'Headstand',
    sanskrit: 'Sirsasana',
    category: 'inversions',
    difficulty: 'advanced',
    muscles: ['core', 'shoulders', 'arms', 'back'],
    benefits: ['Strengthens core', 'Improves focus', 'Increases blood flow to brain'],
    contraindications: ['Neck injury', 'High blood pressure', 'Heart problems'],
    duration: 60,
    image: '🦶',
    color: 'from-red-400 to-orange-500',
    details: {
      pronunciation: 'sheer-SHAHS-ah-nah',
      breath: 'Steady breath, calm mind',
      modifications: ['Against wall', 'Tripod headstand', 'Headstand with blocks'],
      variations: ['Legs split', 'Lotus in air', 'Crow to headstand'],
      focusPoints: ['Crown of head down', 'Core tight', 'Legs long']
    }
  },
  // Balancing
  {
    id: 'tree',
    name: 'Tree Pose',
    sanskrit: 'Vrksasana',
    category: 'balancing',
    difficulty: 'beginner',
    muscles: ['legs', 'core', 'ankles'],
    benefits: ['Improves balance', 'Strengthens ankles', 'Focuses mind'],
    contraindications: ['Headache', 'Low blood pressure', 'Insomnia'],
    duration: 45,
    image: '🌳',
    color: 'from-green-400 to-emerald-500',
    details: {
      pronunciation: 'vrik-SHAHS-ah-nah',
      breath: 'Steady breath, fix gaze on unmoving point',
      modifications: ['Foot on ankle or calf', 'Use wall for support', 'Hands at heart'],
      variations: ['Eagle arms tree', 'Tree with quad stretch', 'Side tree'],
      focusPoints: ['Root through standing foot', 'Hips level', 'Relax shoulders']
    }
  },
  {
    id: 'eagle',
    name: 'Eagle Pose',
    sanskrit: 'Garudasana',
    category: 'balancing',
    difficulty: 'intermediate',
    muscles: ['legs', 'shoulders', 'hips'],
    benefits: ['Improves balance', 'Stretches shoulders', 'Strengthens legs'],
    contraindications: ['Knee injury', 'Low blood pressure'],
    duration: 30,
    image: '🦅',
    color: 'from-amber-500 to-orange-600',
    details: {
      pronunciation: 'gah-rue-DAHS-ah-nah',
      breath: 'Steady breath, relax into the squeeze',
      modifications: ['Single leg eagle', 'Arms in cactus', 'Foot on block'],
      variations: ['Eagle with tree leg', 'Twisted eagle', 'Eagle with backbend'],
      focusPoints: ['Wrap arms deeply', 'Squeeze thighs', 'Lift elbows']
    }
  },
  {
    id: 'dancer',
    name: "Dancer's Pose",
    sanskrit: 'Natarajasana',
    category: 'balancing',
    difficulty: 'advanced',
    muscles: ['quadriceps', 'back', 'shoulders'],
    benefits: ['Improves balance', 'Opens chest', 'Stretches shoulders'],
    contraindications: ['Low blood pressure', 'Ankle injury'],
    duration: 30,
    image: '💃',
    color: 'from-pink-400 to-rose-500',
    details: {
      pronunciation: 'not-ah-raj-AHS-ah-nah',
      breath: 'Inhale to lift, exhale to hold',
      modifications: ['Strap around foot', 'Hand on wall', 'Double strap'],
      variations: ['Lord of the dance', 'Dancer with quad stretch', 'Dancer with backbend'],
      focusPoints: ['Kick into hand', 'Lift chest', 'Stand on big toe']
    }
  },
  // Bends
  {
    id: 'camel',
    name: 'Camel Pose',
    sanskrit: 'Ustrasana',
    category: 'bends',
    difficulty: 'intermediate',
    muscles: ['chest', 'quadriceps', 'hip flexors'],
    benefits: ['Opens chest', 'Stretches hip flexors', 'Energizes body'],
    contraindications: ['High or low blood pressure', 'Migraine', 'Neck injury'],
    duration: 30,
    image: '🐪',
    color: 'from-yellow-400 to-orange-500',
    details: {
      pronunciation: 'oosh-TRAHS-ah-nah',
      breath: 'Inhale to lift chest, exhale to deepen',
      modifications: ['Blocks by ankles', 'Hands on hips', 'Tuck toes'],
      variations: ['Rabbit pose (fetal camel)', 'Spinal roll', 'Half camel'],
      focusPoints: ['Reach hips forward', 'Lift heart', 'Relax head back']
    }
  },
  {
    id: 'cat-cow',
    name: 'Cat-Cow Stretch',
    sanskrit: 'Marjaryasana-Bitilasana',
    category: 'bends',
    difficulty: 'beginner',
    muscles: ['spine', 'core', 'neck'],
    benefits: ['Warms up spine', 'Increases flexibility', 'Massages organs'],
    contraindications: ['Neck injury'],
    duration: 60,
    image: '🐱',
    color: 'from-orange-300 to-amber-400',
    details: {
      pronunciation: 'mar-jar-ee-AHS-ah-nah bee-tee-LAHS-ah-nah',
      breath: 'Inhale on cow (drop belly), exhale on cat (round spine)',
      modifications: ['Smaller range', 'Fists instead of flat hands', 'Seated cat-cow'],
      variations: ['Wild thing (cow)', 'Bitilasana only', 'Marjaryasana only'],
      focusPoints: ['Move slowly', 'Full breath per movement', 'Relax shoulders']
    }
  },
  {
    id: 'child',
    name: "Child's Pose",
    sanskrit: 'Balasana',
    category: 'restorative',
    difficulty: 'beginner',
    muscles: ['back', 'hips', 'ankles'],
    benefits: ['Calms mind', 'Relieves tension', 'Gently stretches back'],
    contraindications: ['Diarrhea', 'Pregnancy', 'Knee injury'],
    duration: 60,
    image: '👼',
    color: 'from-sky-300 to-blue-400',
    details: {
      pronunciation: 'bah-LAHS-ah-nah',
      breath: 'Deep belly breaths, relax on each exhale',
      modifications: ['Blanket under knees', 'Knees wide', 'Arms forward or back'],
      variations: ['Side-lying child', 'Extended child', 'Threaded needle from child'],
      focusPoints: ['Hips sink toward heels', 'Relax shoulders', 'Forehead on floor']
    }
  },
  {
    id: 'puppy',
    name: 'Extended Puppy Pose',
    sanskrit: 'Uttana Shishosana',
    category: 'restorative',
    difficulty: 'beginner',
    muscles: ['spine', 'shoulders', 'arms'],
    benefits: ['Stretches spine', 'Opens shoulders', 'Calms mind'],
    contraindications: ['Knee injury'],
    duration: 60,
    image: '🐶',
    color: 'from-amber-300 to-yellow-400',
    details: {
      pronunciation: 'OOT-tana shee-SHOE-sah-nah',
      breath: 'Breathe into back, release on exhale',
      modifications: ['Block under chest', 'Forehead on floor', 'Knees wide'],
      variations: ['Puppy with twist', 'Puppy with reach', 'Dolphin from puppy'],
      focusPoints: ['Hips over knees', 'Arms parallel', 'Melt heart toward floor']
    }
  },
  // Restorative
  {
    id: 'reclined-bound-angle',
    name: 'Reclined Bound Angle',
    sanskrit: 'Supta Baddha Konasana',
    category: 'restorative',
    difficulty: 'beginner',
    muscles: ['inner thighs', 'chest', 'hips'],
    benefits: ['Opens hips', 'Stimulates heart', 'Relieves stress'],
    contraindications: ['Groin injury', 'Knee injury'],
    duration: 180,
    image: '🦶',
    color: 'from-fuchsia-300 to-pink-400',
    details: {
      pronunciation: 'SOUP-tah BAH-dah cone-AHS-ah-nah',
      breath: 'Deep relaxing breaths, let gravity open hips',
      modifications: ['Blocks under thighs', 'Bolster under back', 'Blankets under knees'],
      variations: ['With strap', 'Single leg', 'With essential oils'],
      focusPoints: ['Relax inner thighs', 'Open hip creases', 'Arms out to sides']
    }
  },
  {
    id: 'supported-fish',
    name: 'Supported Fish Pose',
    sanskrit: 'Matsyasana',
    category: 'restorative',
    difficulty: 'beginner',
    muscles: ['chest', 'throat', 'hip flexors'],
    benefits: ['Opens chest', 'Improves posture', 'Relieves respiratory issues'],
    contraindications: ['Serious neck injury', 'Low blood pressure'],
    duration: 120,
    image: '🐟',
    color: 'from-cyan-300 to-blue-400',
    details: {
      pronunciation: 'mot-see-AHS-ah-nah',
      breath: 'Deep, relaxed breaths into chest',
      modifications: ['Block under upper back', 'Block under shoulders', 'Blanket support'],
      variations: ['Without props', 'Legs in lotus', 'Arms in cactus'],
      focusPoints: ['Support under shoulder blades', 'Let head drop back', 'Open throat']
    }
  },
  {
    id: 'yoga-nidra',
    name: 'Yoga Nidra',
    sanskrit: 'Yogic Sleep',
    category: 'restorative',
    difficulty: 'beginner',
    muscles: ['full body'],
    benefits: ['Deep relaxation', 'Reduces anxiety', 'Improves sleep'],
    contraindications: ['Depression (may worsen)'],
    duration: 600,
    image: '🌟',
    color: 'from-violet-300 to-purple-400',
    details: {
      pronunciation: 'YOH-gah NEE-drah',
      breath: 'Natural breath, focus on inhale/exhale',
      modifications: ['Bolster under knees', 'Eye pillow', 'Blanket over body'],
      variations: ['Progressive relaxation', 'Body scan', 'Visualization'],
      focusPoints: ['Set intention', 'Rotate consciousness', 'Return to breath']
    }
  },
  // Transition/Multi-use postures
  {
    id: 'standing',
    name: 'Standing',
    sanskrit: 'Tadasana',
    category: 'standing',
    difficulty: 'beginner',
    muscles: ['legs', 'core'],
    benefits: ['Foundation pose', 'Centers energy'],
    contraindications: [],
    duration: 15,
    image: '🧍',
    color: 'from-gray-400 to-gray-500',
  },
  {
    id: 'half-lift',
    name: 'Half Lift',
    sanskrit: 'Ardha Uttanasana',
    category: 'standing',
    difficulty: 'beginner',
    muscles: ['back', 'core'],
    benefits: ['Prepares for forward fold', 'Strengthens back'],
    contraindications: [],
    duration: 10,
    image: '🙆',
    color: 'from-teal-400 to-cyan-500',
    details: {
      pronunciation: 'ARE-dah oot-tan-AHS-ah-nah',
      breath: 'Inhale to lift, exhale to fold',
      modifications: ['Hands on shins', 'Micro bend in knees'],
      variations: ['Full forward fold', 'Flat back'],
      focusPoints: ['Long spine', 'Gaze forward', 'Core engaged']
    }
  },
  {
    id: 'chaturanga',
    name: 'Four-Limbed Staff',
    sanskrit: 'Chaturanga Dandasana',
    category: 'prone',
    difficulty: 'intermediate',
    muscles: ['arms', 'core', 'back'],
    benefits: ['Strengthens arms', 'Builds core stability'],
    contraindications: ['Carpal tunnel', 'Pregnancy'],
    duration: 10,
    image: '⬇️',
    color: 'from-amber-500 to-orange-600',
    details: {
      pronunciation: 'chat-our-ANG-gah don-DAHS-ah-nah',
      breath: 'Exhale to lower',
      modifications: ['Knees down', 'Block under chest', 'High plank'],
      variations: ['Knee chaturanga', 'Three-limbed dog'],
      focusPoints: ['Elbows at 90 degrees', 'Body in straight line', 'Shoulders over wrists']
    }
  },
  {
    id: 'supine-twist',
    name: 'Supine Twist',
    sanskrit: 'Jathara Parivartanasana',
    category: 'twists',
    difficulty: 'beginner',
    muscles: ['obliques', 'spine', 'hips'],
    benefits: ['Releases lower back', 'Stretches glutes'],
    contraindications: ['Spine injury'],
    duration: 60,
    image: '🔃',
    color: 'from-emerald-400 to-teal-500',
    details: {
      pronunciation: 'JAH-tar-ah par-ee-var-tan-AHS-ah-nah',
      breath: 'Exhale into twist',
      modifications: ['Blanket under knee', 'Arms out'],
      variations: ['Both knees', 'Eagle legs'],
      focusPoints: ['Hips level', 'Shoulders down', 'Relax neck']
    }
  },
  {
    id: 'low-lunge',
    name: 'Low Lunge',
    sanskrit: 'Anjaneyasana',
    category: 'standing',
    difficulty: 'beginner',
    muscles: ['hip flexors', 'quadriceps', 'groin'],
    benefits: ['Opens hip flexors', 'Stretches thighs'],
    contraindications: ['Knee injury'],
    duration: 45,
    image: '🏃',
    color: 'from-orange-400 to-yellow-500',
    details: {
      pronunciation: 'AHN-jah-nay-AHS-ah-nah',
      breath: 'Breathe into hip flexor',
      modifications: ['Back knee down', 'Hands on hips', 'Blocks under hands'],
      variations: ['High lunge', 'Arms overhead', 'Spinal twist'],
      focusPoints: ['Front knee over ankle', 'Back heel reaches back', 'Hips square forward']
    }
  },
  {
    id: 'neck-rolls',
    name: 'Neck Rolls',
    sanskrit: 'Griva Sanchalana',
    category: 'seated',
    difficulty: 'beginner',
    muscles: ['neck', 'shoulders'],
    benefits: ['Releases neck tension', 'Improves mobility'],
    contraindications: ['Neck injury'],
    duration: 30,
    image: '🔄',
    color: 'from-slate-400 to-gray-500',
    details: {
      pronunciation: 'GREE-vah san-cha-LAH-nah',
      breath: 'Slow, controlled breaths',
      modifications: ['Smaller circles', 'One direction only'],
      variations: ['Side to side', 'Ear to shoulder'],
      focusPoints: ['Relax shoulders', 'Chin to chest', 'No force']
    }
  },
  {
    id: 'shoulder-shrugs',
    name: 'Shoulder Shrugs',
    sanskrit: 'Skandha Chakra',
    category: 'seated',
    difficulty: 'beginner',
    muscles: ['shoulders', 'upper back'],
    benefits: ['Releases shoulder tension', 'Improves circulation'],
    contraindications: [],
    duration: 20,
    image: '🙋',
    color: 'from-rose-400 to-pink-500',
    details: {
      pronunciation: 'SKUN-dah CHOO-krah',
      breath: 'Inhale up, exhale down',
      modifications: ['Smaller movement', 'Hold at top'],
      variations: ['Shoulder rolls', 'Shoulder circles'],
      focusPoints: ['Lift to ears', 'Drop completely', 'Squeeze shoulder blades']
    }
  },
  {
    id: 'seated',
    name: 'Seated',
    sanskrit: 'Sukhasana',
    category: 'seated',
    difficulty: 'beginner',
    muscles: ['hips', 'back'],
    benefits: ['Centering', 'Grounding'],
    contraindications: [],
    duration: 30,
    image: '🧘',
    color: 'from-indigo-400 to-blue-500',
  },
  {
    id: 'supine',
    name: 'Supine Rest',
    sanskrit: 'Savasana',
    category: 'supine',
    difficulty: 'beginner',
    muscles: ['full body'],
    benefits: ['Full relaxation', 'Integration'],
    contraindications: [],
    duration: 60,
    image: '😴',
    color: 'from-sky-400 to-blue-500',
  },
];

// Pre-made class templates
export interface ClassTemplate {
  id: string;
  name: string;
  description: string;
  duration: number; // minutes
  level: 'all-levels' | 'beginner' | 'intermediate' | 'advanced';
  category: string;
  postureIds: string[];
  introduction?: string;
}

export const classTemplates: ClassTemplate[] = [
  {
    id: 'morning-flow',
    name: 'Morning Flow',
    description: 'Energizing sequence to wake up the body and mind',
    duration: 30,
    level: 'beginner',
    category: 'energizing',
    introduction: 'Start your day with intention. This gentle flow will awaken your spine, open your chest, and set a positive tone for the day ahead.',
    postureIds: ['mountain', 'cat-cow', 'downward-dog', 'forward-fold', 'standing', 'warrior-1', 'warrior-2', 'triangle', 'chair', 'forward-fold', 'mountain', 'corpse']
  },
  {
    id: 'evening-wind-down',
    name: 'Evening Wind Down',
    description: 'Calming sequence to release tension and prepare for rest',
    duration: 25,
    level: 'all-levels',
    category: 'relaxing',
    introduction: 'Let go of the day\'s tension. This restorative sequence will help you release physical and mental stress, preparing your body for deep rest.',
    postureIds: ['easy-pose', 'cat-cow', 'child', 'pigeon', 'seated-forward', 'bound-angle', 'supine', 'happy-baby', 'reclined-twist', 'corpse', 'yoga-nidra']
  },
  {
    id: 'hip-opening',
    name: 'Hip Opening Flow',
    description: 'Deep stretches to release hip tension and improve flexibility',
    duration: 45,
    level: 'intermediate',
    category: 'stretching',
    introduction: 'Our hips hold onto stress and emotions. This sequence will help you release deep hip tension and restore mobility.',
    postureIds: ['mountain', 'forward-fold', 'low-lunge', 'lizard', 'pigeon', 'fire-log', 'frog', 'bound-angle', 'reclined-twist', 'happy-baby', 'legs-up-wall', 'corpse']
  },
  {
    id: 'balance-flow',
    name: 'Balance & Focus',
    description: 'Standing poses to improve balance, strength, and concentration',
    duration: 35,
    level: 'intermediate',
    category: 'strengthening',
    introduction: 'Balance is a skill that requires presence and practice. This sequence challenges your stability while building strength and focus.',
    postureIds: ['mountain', 'chair', 'warrior-3', 'eagle', 'half-moon', 'tree', 'warrior-1', 'warrior-2', 'triangle', 'forward-fold', 'mountain', 'corpse']
  },
  {
    id: 'back-care',
    name: 'Back Care & Relief',
    description: 'Gentle movements to strengthen and soothe the spine',
    duration: 30,
    level: 'beginner',
    category: 'therapeutic',
    introduction: 'Your spine is your lifeline. This gentle sequence will help release tension, strengthen your back muscles, and improve posture.',
    postureIds: ['cat-cow', 'sphinx', 'cobra', 'locust', 'bridge', 'supine-twist', 'wind-relieving', 'happy-baby', 'child', 'corpse']
  },
  {
    id: 'sneaky-desk',
    name: 'Sneaky Desk Stretch',
    description: 'Quick sequence for office workers to relieve tension',
    duration: 10,
    level: 'all-levels',
    category: 'quick',
    introduction: 'No mat needed! This sequence can be done right at your desk to release tension from sitting.',
    postureIds: ['mountain', 'seated-forward', 'neck-rolls', 'shoulder-shrugs', 'seated-twist', 'easy-pose', 'standing']
  },
  {
    id: 'lunch-break',
    name: 'Lunch Break Reset',
    description: 'Midday energizer to boost focus and reset posture',
    duration: 15,
    level: 'beginner',
    category: 'energizing',
    introduction: 'Hit the reset button on your afternoon. This quick flow will energize your body and clear your mind.',
    postureIds: ['mountain', 'chair', 'warrior-1', 'warrior-2', 'triangle', 'downward-dog', 'forward-fold', 'mountain', 'corpse']
  },
  {
    id: 'sun salutation',
    name: 'Sun Salutation A',
    description: 'Classic vinyasa sequence to build heat and flow',
    duration: 20,
    level: 'beginner',
    category: 'flow',
    introduction: 'The foundation of vinyasa yoga. This flowing sequence will warm your body, build strength, and synchronize breath with movement.',
    postureIds: ['mountain', 'forward-fold', 'half-lift', 'chaturanga', 'upward-dog', 'downward-dog', 'standing']
  },
  {
    id: 'deep-twist',
    name: 'Detox & Twist',
    description: 'Wring out tension with deep twisting poses',
    duration: 40,
    level: 'intermediate',
    category: 'detox',
    introduction: 'Twists massage your internal organs and release spinal tension. This sequence will leave you feeling refreshed and spacious.',
    postureIds: ['easy-pose', 'seated-twist', 'revolved-triangle', 'reclined-twist', 'wind-relieving', 'supine-twist', 'pigeon', 'reclined-twist', 'corpse']
  },
  {
    id: 'bedtime-story',
    name: 'Bedtime Story',
    description: 'Ultimate wind-down sequence for deep sleep',
    duration: 20,
    level: 'all-levels',
    category: 'sleep',
    introduction: 'Let go of the day completely. This final sequence prepares your body and mind for restorative sleep.',
    postureIds: ['child', 'cat-cow', 'forward-fold', 'low-lunge', 'pigeon', 'seated-forward', 'supine', 'reclined-bound-angle', 'legs-up-wall', 'corpse', 'yoga-nidra']
  },
];
