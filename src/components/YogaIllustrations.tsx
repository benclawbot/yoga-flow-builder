import { Posture } from '@/data/postures';

// Simple elegant SVG yoga pose illustrations
// Each returns an SVG string that can be used inline

const BASE_SVG = (content: string, viewBox: string = "0 0 100 100") => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  ${content}
</svg>
`;

// Hair/head styling
const HEAD = `<circle cx="50" cy="18" r="8" fill="none" stroke-width="2"/>
<path d="M42 15 Q35 12 33 18 Q31 24 38 22" stroke-width="1.5"/>
<path d="M58 15 Q65 12 67 18 Q69 24 62 22" stroke-width="1.5"/>
<path d="M42 14 Q50 8 58 14" stroke-width="1.5"/>`;

// Body base (woman in fitted top and yoga pants)
const BODY = `<path d="M50 26 L50 45" stroke-width="2"/>
<path d="M50 26 L42 35 L40 45" stroke-width="1.5"/>
<path d="M50 26 L58 35 L60 45" stroke-width="1.5"/>
<path d="M45 28 Q50 32 55 28" stroke-width="1.5"/>
<path d="M50 45 L43 75 L41 95" stroke-width="2"/>
<path d="M50 45 L57 75 L59 95" stroke-width="2"/>`;

// Mountain Pose - standing tall
export const MOUNTAIN = `<g>
  ${HEAD}
  <path d="M50 26 L50 45" stroke-width="2"/>
  <path d="M50 26 L42 36 L38 45" stroke-width="1.5"/>
  <path d="M50 26 L58 36 L62 45" stroke-width="1.5"/>
  <path d="M45 28 Q50 32 55 28" stroke-width="1.5"/>
  <path d="M50 45 L43 75 L41 95" stroke-width="2"/>
  <path d="M50 45 L57 75 L59 95" stroke-width="2"/>
  <ellipse cx="41" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
  <ellipse cx="59" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
</g>`;

// Warrior 1 - lunge with arms up
export const WARRIOR_1 = `<g>
  ${HEAD}
  <path d="M50 26 L50 45" stroke-width="2"/>
  <path d="M50 26 L42 32 L32 18" stroke-width="1.5"/>
  <path d="M50 26 L58 32 L68 18" stroke-width="1.5"/>
  <path d="M50 45 L35 65 L30 95" stroke-width="2"/>
  <path d="M50 45 L62 60 L75 90" stroke-width="2"/>
  <ellipse cx="30" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
  <ellipse cx="75" cy="91" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
</g>`;

// Warrior 2 - wide stance arms out
export const WARRIOR_2 = `<g>
  ${HEAD}
  <path d="M50 26 L50 45" stroke-width="2"/>
  <path d="M50 28 L25 30 L20 32" stroke-width="1.5"/>
  <path d="M50 28 L75 30 L80 32" stroke-width="1.5"/>
  <path d="M50 45 L30 65 L25 95" stroke-width="2"/>
  <path d="M50 45 L70 65 L75 95" stroke-width="2"/>
  <ellipse cx="25" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
  <ellipse cx="75" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
</g>`;

// Warrior 3 - balancing
export const WARRIOR_3 = `<g>
  ${HEAD}
  <path d="M50 26 L50 45" stroke-width="2"/>
  <path d="M50 28 L30 30 L25 32" stroke-width="1.5"/>
  <path d="M50 28 L70 25 L75 23" stroke-width="1.5"/>
  <path d="M50 45 L50 65 L55 95" stroke-width="2"/>
  <path d="M50 45 L70 55 L85 50" stroke-width="2"/>
  <ellipse cx="55" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
  <ellipse cx="85" cy="51" rx="3" ry="1.5" fill="currentColor" opacity="0.2"/>
</g>`;

// Downward Dog - inverted V
export const DOWNWARD_DOG = `<g>
  ${HEAD}
  <path d="M30 50 L50 30 L70 50" stroke-width="2"/>
  <path d="M30 50 L25 45" stroke-width="1.5"/>
  <path d="M30 50 L28 75" stroke-width="2"/>
  <path d="M70 50 L72 75" stroke-width="2"/>
  <ellipse cx="28" cy="76" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
  <ellipse cx="72" cy="76" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
  <circle cx="35" cy="42" r="6" fill="none" stroke-width="2"/>
</g>`;

// Tree Pose - standing on one leg
export const TREE = `<g>
  ${HEAD}
  <path d="M50 26 L50 45" stroke-width="2"/>
  <path d="M50 28 L45 22 L48 18" stroke-width="1.5"/>
  <path d="M50 28 L55 22 L52 18" stroke-width="1.5"/>
  <path d="M50 45 L50 75 L50 95" stroke-width="2"/>
  <path d="M50 55 L58 50 L60 55" stroke-width="1.5"/>
  <path d="M50 55 L42 50 L40 55" stroke-width="1.5"/>
  <ellipse cx="50" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
</g>`;

// Triangle Pose
export const TRIANGLE = `<g>
  ${HEAD}
  <path d="M50 26 L50 40" stroke-width="2"/>
  <path d="M50 28 L30 35 L25 33" stroke-width="1.5"/>
  <path d="M50 40 L75 70 L80 95" stroke-width="2"/>
  <path d="M50 40 L25 55 L15 60" stroke-width="2"/>
  <ellipse cx="15" cy="61" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
  <ellipse cx="80" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
</g>`;

// Chair Pose - sitting
export const CHAIR = `<g>
  ${HEAD}
  <path d="M50 26 L50 45" stroke-width="2"/>
  <path d="M50 28 L42 32 L40 28" stroke-width="1.5"/>
  <path d="M50 28 L58 32 L60 28" stroke-width="1.5"/>
  <path d="M50 45 L45 55 L40 75 L38 95" stroke-width="2"/>
  <path d="M50 45 L55 55 L60 75 L62 95" stroke-width="2"/>
  <ellipse cx="38" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
  <ellipse cx="62" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
</g>`;

// Forward Fold
export const FORWARD_FOLD = `<g>
  ${HEAD}
  <path d="M50 45 L50 55 L50 65" stroke-width="2"/>
  <path d="M50 55 L40 45 L30 40" stroke-width="1.5"/>
  <path d="M50 55 L60 45 L70 40" stroke-width="1.5"/>
  <path d="M50 65 L50 85 L50 95" stroke-width="2"/>
  <ellipse cx="50" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
  <circle cx="40" cy="35" r="6" fill="none" stroke-width="2"/>
</g>`;

// Pigeon Pose - deep hip opener
export const PIGEON = `<g>
  ${HEAD}
  <path d="M35 45 L35 55" stroke-width="2"/>
  <path d="M35 45 L28 40 L25 45" stroke-width="1.5"/>
  <path d="M35 55 L30 70 L25 95" stroke-width="2"/>
  <path d="M35 55 L55 60 L75 70 L85 75" stroke-width="2"/>
  <circle cx="25" cy="42" r="5" fill="none" stroke-width="2"/>
  <ellipse cx="25" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
</g>`;

// Cobra Pose
export const COBRA = `<g>
  <path d="M30 75 L50 65 L70 75" stroke-width="2"/>
  <path d="M50 65 L50 45 L50 40" stroke-width="2"/>
  <path d="M50 50 L40 55 L35 65" stroke-width="1.5"/>
  <path d="M50 50 L60 55 L65 65" stroke-width="1.5"/>
  <circle cx="50" cy="35" r="7" fill="none" stroke-width="2"/>
  <path d="M40 38 Q50 30 60 38" stroke-width="1.5"/>
  <path d="M30 78 L25 95 L23 96" stroke-width="1.5"/>
  <path d="M70 78 L75 95 L77 96" stroke-width="1.5"/>
</g>`;

// Child's Pose
export const CHILD = `<g>
  <path d="M30 55 L45 50 L55 55" stroke-width="2"/>
  <path d="M55 55 L65 60 L70 70" stroke-width="2"/>
  <path d="M30 55 L28 50" stroke-width="1.5"/>
  <path d="M70 70 L85 75 L95 78" stroke-width="1.5"/>
  <ellipse cx="95" cy="79" rx="3" ry="1.5" fill="currentColor" opacity="0.2"/>
  <circle cx="28" cy="46" r="6" fill="none" stroke-width="2"/>
</g>`;

// Corpse / Savasana
export const CORPSE = `<g>
  <path d="M20 50 L80 50" stroke-width="2"/>
  <path d="M30 50 L25 35" stroke-width="1.5"/>
  <path d="M30 50 L25 65" stroke-width="1.5"/>
  <path d="M70 50 L65 38" stroke-width="1.5"/>
  <path d="M70 50 L75 62" stroke-width="1.5"/>
  <circle cx="20" cy="50" r="7" fill="none" stroke-width="2"/>
  <path d="M15 48 L10 46" stroke-width="1"/>
  <path d="M15 52 L10 54" stroke-width="1"/>
</g>`;

// Cat-Cow
export const CAT_COW = `<g>
  <path d="M25 50 Q40 40 55 50 Q70 60 85 50" stroke-width="2"/>
  <path d="M35 50 L30 40" stroke-width="1.5"/>
  <path d="M35 50 L30 60" stroke-width="1.5"/>
  <path d="M65 50 L70 40" stroke-width="1.5"/>
  <path d="M65 50 L70 60" stroke-width="1.5"/>
  <circle cx="85" cy="50" r="6" fill="none" stroke-width="2"/>
</g>`;

// Seated Forward Bend
export const SEATED_FORWARD = `<g>
  <path d="M25 45 L60 45" stroke-width="2"/>
  <path d="M35 45 L30 50 L25 45" stroke-width="1.5"/>
  <path d="M35 45 L30 40 L25 35" stroke-width="1.5"/>
  <path d="M60 45 L75 50 L85 55" stroke-width="1.5"/>
  <circle cx="20" cy="45" r="6" fill="none" stroke-width="2"/>
  <path d="M25 75 L85 75" stroke-width="2"/>
  <ellipse cx="85" cy="76" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
</g>`;

// Easy Pose / Meditation
export const EASY_POSE = `<g>
  <circle cx="50" cy="25" r="7" fill="none" stroke-width="2"/>
  <path d="M42 28 Q50 35 58 28" stroke-width="1.5"/>
  <path d="M50 32 L50 50" stroke-width="2"/>
  <path d="M50 50 L35 60 L30 75" stroke-width="2"/>
  <path d="M50 50 L65 60 L70 75" stroke-width="2"/>
  <path d="M30 75 L40 70 L50 75" stroke-width="2"/>
  <path d="M50 75 L60 70 L70 75" stroke-width="2"/>
</g>`;

// Bridge Pose
export const BRIDGE = `<g>
  <path d="M25 70 Q50 40 75 70" stroke-width="2"/>
  <path d="M50 45 L50 40" stroke-width="2"/>
  <path d="M50 40 L35 45" stroke-width="1.5"/>
  <path d="M50 40 L65 45" stroke-width="1.5"/>
  <circle cx="50" cy="35" r="6" fill="none" stroke-width="2"/>
  <path d="M25 70 L20 75" stroke-width="1.5"/>
  <path d="M75 70 L80 75" stroke-width="1.5"/>
</g>`;

// Happy Baby
export const HAPPY_BABY = `<g>
  <path d="M50 50 Q50 70 50 75" stroke-width="2"/>
  <path d="M35 55 L30 45 L25 40" stroke-width="1.5"/>
  <path d="M65 55 L70 45 L75 40" stroke-width="1.5"/>
  <path d="M50 75 L40 60 L30 50 L25 45" stroke-width="2"/>
  <path d="M50 75 L60 60 L70 50 L75 45" stroke-width="2"/>
  <circle cx="50" cy="40" r="6" fill="none" stroke-width="2"/>
  <path d="M25 45 Q30 42 32 44" stroke-width="1"/>
  <path d="M75 45 Q70 42 68 44" stroke-width="1"/>
</g>`;

// Half Moon
export const HALF_MOON = `<g>
  <path d="M50 45 L50 70" stroke-width="2"/>
  <path d="M50 45 L30 50" stroke-width="1.5"/>
  <path d="M50 70 L50 95" stroke-width="2"/>
  <path d="M50 45 L75 30 L80 28" stroke-width="2"/>
  <circle cx="50" cy="38" r="6" fill="none" stroke-width="2"/>
  <ellipse cx="50" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
  <ellipse cx="80" cy="29" rx="3" ry="1.5" fill="currentColor" opacity="0.2"/>
</g>`;

// Eagle Pose
export const EAGLE = `<g>
  ${HEAD}
  <path d="M50 26 L50 45" stroke-width="2"/>
  <path d="M50 28 L45 22 L35 25" stroke-width="1.5"/>
  <path d="M50 28 L55 22 L65 25" stroke-width="1.5"/>
  <path d="M50 45 L50 65" stroke-width="2"/>
  <path d="M50 55 L45 60 L50 65 L55 60 L50 65" stroke-width="1.5"/>
  <path d="M50 65 L48 95" stroke-width="2"/>
  <ellipse cx="48" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
</g>`;

// Dancer's Pose
export const DANCER = `<g>
  ${HEAD}
  <path d="M50 26 L50 45" stroke-width="2"/>
  <path d="M50 28 L42 22 L38 25" stroke-width="1.5"/>
  <path d="M50 45 L50 75 L50 95" stroke-width="2"/>
  <path d="M50 45 L60 55 L75 45 L80 40" stroke-width="2"/>
  <ellipse cx="50" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
  <ellipse cx="80" cy="41" rx="3" ry="1.5" fill="currentColor" opacity="0.2"/>
</g>`;

// Camel Pose
export const CAMEL = `<g>
  <path d="M50 30 Q50 50 50 70" stroke-width="2"/>
  <path d="M50 35 L40 50 L35 65" stroke-width="1.5"/>
  <path d="M50 35 L60 50 L65 65" stroke-width="1.5"/>
  <path d="M50 70 L40 95" stroke-width="2"/>
  <path d="M50 70 L60 95" stroke-width="2"/>
  <circle cx="50" cy="25" r="6" fill="none" stroke-width="2"/>
  <path d="M44 22 Q50 18 56 22" stroke-width="1.5"/>
  <ellipse cx="40" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
  <ellipse cx="60" cy="96" rx="4" ry="2" fill="currentColor" opacity="0.2"/>
</g>`;

// Bound Angle / Butterfly
export const BOUND_ANGLE = `<g>
  <circle cx="50" cy="30" r="6" fill="none" stroke-width="2"/>
  <path d="M50 36 L50 50" stroke-width="2"/>
  <path d="M50 50 L35 60 L25 55" stroke-width="2"/>
  <path d="M50 50 L65 60 L75 55" stroke-width="2"/>
  <path d="M25 55 L75 55" stroke-width="1.5"/>
  <path d="M35 60 L65 60" stroke-width="1.5"/>
</g>`;

// Reclined Twist
export const RECLINED_TWIST = `<g>
  <path d="M20 55 L80 55" stroke-width="2"/>
  <path d="M55 55 L50 50" stroke-width="2"/>
  <path d="M50 50 L55 45" stroke-width="1.5"/>
  <path d="M50 50 L45 45" stroke-width="1.5"/>
  <circle cx="80" cy="55" r="6" fill="none" stroke-width="2"/>
  <path d="M20 55 L15 60" stroke-width="1.5"/>
  <path d="M20 55 L15 50" stroke-width="1.5"/>
</g>`;

// Sphinx Pose
export const SPHINX = `<g>
  <path d="M30 70 L50 65 L70 70" stroke-width="2"/>
  <path d="M50 65 L50 50" stroke-width="2"/>
  <path d="M50 55 L40 60" stroke-width="1.5"/>
  <path d="M50 55 L60 60" stroke-width="1.5"/>
  <circle cx="50" cy="42" r="7" fill="none" stroke-width="2"/>
  <path d="M45 40 Q50 36 55 40" stroke-width="1.5"/>
  <path d="M30 72 L25 95" stroke-width="1.5"/>
  <path d="M70 72 L75 95" stroke-width="1.5"/>
</g>`;

// Locust
export const LOCUST = `<g>
  <path d="M25 50 L75 50" stroke-width="2"/>
  <path d="M25 50 L20 40 L15 38" stroke-width="1.5"/>
  <path d="M25 50 L20 60 L15 62" stroke-width="1.5"/>
  <path d="M75 50 L85 45 L95 48" stroke-width="2"/>
  <circle cx="15" cy="36" r="5" fill="none" stroke-width="2"/>
</g>`;

// Plank
export const PLANK = `<g>
  <path d="M20 55 L80 55" stroke-width="2"/>
  <path d="M30 55 L28 45" stroke-width="2"/>
  <path d="M30 55 L28 65" stroke-width="2"/>
  <path d="M70 55 L85 50" stroke-width="1.5"/>
  <circle cx="20" cy="55" r="6" fill="none" stroke-width="2"/>
</g>`;

// Map of posture IDs to SVG content
export const poseIllustrations: Record<string, string> = {
  'mountain': MOUNTAIN,
  'standing': MOUNTAIN,
  'warrior-1': WARRIOR_1,
  'warrior-2': WARRIOR_2,
  'warrior-3': WARRIOR_3,
  'downward-dog': DOWNWARD_DOG,
  'tree': TREE,
  'triangle': TRIANGLE,
  'chair': CHAIR,
  'forward-fold': FORWARD_FOLD,
  'pigeon': PIGEON,
  'cobra': COBRA,
  'upward-dog': COBRA,
  'child': CHILD,
  'corpse': CORPSE,
  'yoga-nidra': CORPSE,
  'cat-cow': CAT_COW,
  'seated-forward': SEATED_FORWARD,
  'easy-pose': EASY_POSE,
  'seated': EASY_POSE,
  'bridge': BRIDGE,
  'happy-baby': HAPPY_BABY,
  'half-moon': HALF_MOON,
  'eagle': EAGLE,
  'dancer': DANCER,
  'camel': CAMEL,
  'bound-angle': BOUND_ANGLE,
  'reclined-twist': RECLINED_TWIST,
  'supine-twist': RECLINED_TWIST,
  'sphinx': SPHINX,
  'locust': LOCUST,
  'chaturanga': PLANK,
  'plank': PLANK,
  // Add more mappings...
};

// Get SVG illustration for a posture
export function getPostureIllustration(postureId: string): string {
  // Check if we have a specific illustration
  if (poseIllustrations[postureId]) {
    return poseIllustrations[postureId];
  }
  
  // Default to mountain pose
  return MOUNTAIN;
}

// Create a complete SVG component string
export function createPostureSVG(postureId: string, className: string = ""): string {
  const content = getPostureIllustration(postureId);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}">${content}</svg>`;
}
