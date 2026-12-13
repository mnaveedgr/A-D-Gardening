import adGardeningLogo from '../assets/images/ad-gardening-logo.jpg';
import brickRetainingWallSteps from '../assets/images/brick-retaining-wall-steps.jpg';
import charcoalHerringboneDriveway from '../assets/images/charcoal-herringbone-driveway.jpg';
import charcoalRedDiamondDriveway from '../assets/images/charcoal-red-diamond-driveway.jpg';
import circularArtificialLawnPaving from '../assets/images/circular-artificial-lawn-paving.jpg';
import countryCobblesPaving from '../assets/images/country-cobbles-paving.jpg';
import curvedBrickStepsTerrace from '../assets/images/curved-brick-steps-terrace.jpg';
import curvedGardenTransformation from '../assets/images/curved-garden-transformation.jpg';
import curvedSandstoneGardenPath from '../assets/images/curved-sandstone-garden-path.jpg';
import diamondInlayBlockDriveway from '../assets/images/diamond-inlay-block-driveway.jpg';
import drivewaySubbasePrep from '../assets/images/driveway-subbase-prep.jpg';
import frontDrivewayRenderedWall from '../assets/images/front-driveway-rendered-wall.jpg';
import gardenMakeoverPergolaTurf from '../assets/images/garden-makeover-pergola-turf.jpg';
import greySandstoneStepsLawn from '../assets/images/grey-sandstone-steps-lawn.jpg';
import herringboneDiamondBrickWall from '../assets/images/herringbone-diamond-brick-wall.jpg';
import herringboneDrivewayCollage from '../assets/images/herringbone-driveway-collage.jpg';
import lushLawnSleeperBorders from '../assets/images/lush-lawn-sleeper-borders.jpg';
import naturalCrazyPavingLawn from '../assets/images/natural-crazy-paving-lawn.jpg';
import pergolaSandstonePatio from '../assets/images/pergola-sandstone-patio.jpg';
import porcelainPatioPlanters from '../assets/images/porcelain-patio-planters.jpg';
import sandstoneSunCirclePatio from '../assets/images/sandstone-sun-circle-patio.jpg';
import slateStoneTerrace from '../assets/images/slate-stone-terrace.jpg';
import tarmacBrickBorderDriveway from '../assets/images/tarmac-brick-border-driveway.jpg';
import timberFencingConcretePosts from '../assets/images/timber-fencing-concrete-posts.jpg';

export type GalleryCategory =
  | 'All'
  | 'Driveways'
  | 'Patios & Stone'
  | 'Lawns & Turf'
  | 'Fencing & Pergolas'
  | 'Steps & Walls';

export interface HeroSlide {
  id: string;
  indexLabel: string;
  category: string;
  location: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string[];
  ctaLabel: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  materials: string;
  description: string;
  image: string;
  alt: string;
}

export interface BeforeAfterPair {
  id: string;
  title: string;
  location: string;
  summary: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export const BUSINESS_INFO = {
  companyName: 'A & D Gardening Services Ltd',
  shortName: 'A & D Gardening',
  tagline: "We're Not Just Better, We're the Best",
  heroHeadline: 'Doing Business the Right Way',
  welcomeCopy:
    'Welcome to A & D Gardening Services Ltd, where customer satisfaction achieved by quality work at a very competitive price is our main priority. With 20 years of experience in London and surrounding areas, you receive expert advice and guidance for creating a beautiful, long-lasting driveway, patio, or outdoor living space that enhances your property and lifestyle.',
  aboutHeading: 'Our Background',
  aboutParagraph:
    'A & D Gardening Services Ltd is a well-established company that has built an enviable reputation supplying high-quality, professional landscaping services across Enfield, North London, and the wider London area. With over 20 years of hands-on experience, we believe every customer deserves the highest standard of craftsmanship and care.',
  exceedingHeading: 'Exceeding Your Expectations',
  exceedingParagraph:
    'A & D Gardening and Landscaping Services has earned its positive reputation by going out of our way to deliver truly exceptional work for each homeowner. We understand that site requirements and ideas can evolve, and our team adapts smoothly to bring your finished outdoor space to life.',
  phoneDisplay: '07449 697851',
  phoneHref: 'tel:07449697851',
  email: 'ADgardeninglandscapingservices@gmail.com',
  address: "72A Queen Anne's Grove, Enfield, EN1 2JT",
  serviceArea: 'Enfield, North London & Surrounding London Boroughs',
  logoImage: adGardeningLogo,
};

export const CORE_PILLARS = [
  {
    number: '20+ Years',
    title: 'London Landscaping Experience',
    description: 'Two decades building driveways, patios, and gardens across North London.',
  },
  {
    number: 'Top Brands',
    title: 'Guaranteed Quality Materials',
    description: 'Premium natural sandstone, porcelain, block paving, and pressure-treated timber.',
  },
  {
    number: 'Complimentary',
    title: 'Free Design & Planning Service',
    description: 'Practical layout advice, drainage planning, and material pairing included.',
  },
  {
    number: '7 Days / Week',
    title: 'Free No-Obligation Quotes',
    description: 'Open Monday to Sunday for site surveys, advice, and clear written quotations.',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-lawn-terrace',
    indexLabel: '01',
    category: 'Full Garden Design',
    location: 'North London',
    title: 'Manicured Lawns, Sleeper Beds & Porcelain Terraces',
    subtitle:
      'Complete garden transformations combining Indian sandstone dining terraces, raised timber sleeper planters, and crisp featherboard fencing.',
    image: lushLawnSleeperBorders,
    alt: 'Newly landscaped London back garden with lush green lawn, timber sleeper borders, patio terrace, and featherboard fencing',
  },
  {
    id: 'slide-curved-path',
    indexLabel: '02',
    category: 'Paths & Turfing',
    location: 'Enfield & Barnet',
    title: 'Curved Sandstone Pathways with Charcoal Cobble Edging',
    subtitle:
      'Bespoke curved stone walkways framed by contrasting dark setts, striped roll-on turf, and arched trellis-top boundary fencing.',
    image: curvedSandstoneGardenPath,
    alt: 'Curved buff sandstone garden pathway with dark charcoal cobble borders beside a freshly mown striped lawn',
  },
  {
    id: 'slide-pergola-evening',
    indexLabel: '03',
    category: 'Pergolas & Patios',
    location: 'Greater London',
    title: 'Outdoor Entertaining Under Custom Timber Pergolas',
    subtitle:
      'Precision-laid grey Indian sandstone patios paired with timber pergolas, festoon lighting, and low-maintenance garden zones.',
    image: pergolaSandstonePatio,
    alt: 'Grey Indian sandstone patio with wooden dining table beneath a custom timber pergola with festoon lights overlooking a green lawn',
  },
  {
    id: 'slide-brick-steps',
    indexLabel: '04',
    category: 'Brickwork & Steps',
    location: 'Winchmore Hill',
    title: 'Curved Brick Retaining Walls & Wood-Effect Terraces',
    subtitle:
      'Hand-built brick steps and retaining planters transitioning seamlessly from elevated lawns onto warm plank-style terraces.',
    image: curvedBrickStepsTerrace,
    alt: 'Curved red brick garden steps and retaining wall leading from a green lawn onto a warm wood-effect paved terrace',
  },
  {
    id: 'slide-herringbone-drive',
    indexLabel: '05',
    category: 'Block Paving',
    location: 'Enfield, EN1',
    title: 'Architectural Herringbone Driveways & Boundary Walls',
    subtitle:
      'Heavy-duty sub-base engineering with charcoal herringbone block paving, contrast border courses, and custom brickwork.',
    image: charcoalHerringboneDriveway,
    alt: 'Finished charcoal herringbone block paved driveway enclosed by freshly built buff brick boundary walls',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'driveways',
    number: '01.',
    title: 'Block Paved & Tarmac Driveways',
    summary:
      'Long-lasting front driveways engineered from the sub-base up. Choose herringbone charcoal or brindle blocks, decorative diamond inlays, country cobbles, or tarmac with crisp brick borders.',
    details: [
      'Full excavation & compacted MOT Type 1 sub-base',
      'ACO channel drainage & recessed manhole covers',
      'Herringbone, cobble, diamond inlay & tarmac finishes',
    ],
    ctaLabel: 'Request Driveway Quote',
    image: herringboneDiamondBrickWall,
    alt: 'Herringbone block paved driveway with red brick diamond inlay, curved entrance step, and matching boundary wall',
    featured: true,
  },
  {
    id: 'patios',
    number: '02.',
    title: 'Porcelain & Indian Sandstone Patios',
    summary:
      'Precision-laid natural stone, contemporary vitrified porcelain, rustic split slate, and bespoke sun-circle medallions built for year-round British weather.',
    details: [
      'Indian sandstone, slate & Italian porcelain slabs',
      'Weather-resistant pointing & integrated drainage',
      'Bespoke circular features & raised flowerbed planters',
    ],
    ctaLabel: 'Enquire About Patios',
    image: porcelainPatioPlanters,
    alt: 'Contemporary grey porcelain patio with ACO linear drainage and dark rendered raised planters with flowers',
    featured: true,
  },
  {
    id: 'lawns',
    number: '03.',
    title: 'Turfing, Artificial Grass & Borders',
    summary:
      'Freshly laid roll-on natural turf or ultra-realistic artificial grass framed by block-paved curves, timber sleepers, and brick-edged planting beds.',
    details: [
      'Soil levelling, rotavating & topsoil preparation',
      'Pet-friendly, UV-stable artificial lawns with weed membrane',
      'Timber sleeper planters & seasonal border planting',
    ],
    ctaLabel: 'Book Lawn Survey',
    image: circularArtificialLawnPaving,
    alt: 'Circular artificial lawn edged with charcoal block paving and herringbone patio beside timber fencing',
  },
  {
    id: 'steps-walls',
    number: '04.',
    title: 'Retaining Walls, Steps & Pathways',
    summary:
      'Solve sloped gardens with structural retaining walls in face brickwork or smooth grey render, paired with sandstone steps and curved garden paths.',
    details: [
      'Red & buff brick walls with stone coping caps',
      'Rendered contemporary planters & recessed step risers',
      'Curved sandstone walkways with cobble edging',
    ],
    ctaLabel: 'Plan Steps & Walls',
    image: greySandstoneStepsLawn,
    alt: 'Grey sandstone garden steps set into a dark rendered retaining wall overlooking a manicured green lawn',
  },
  {
    id: 'fencing-pergolas',
    number: '05.',
    title: 'Timber Fencing & Bespoke Pergolas',
    summary:
      'Storm-resistant boundary fencing with concrete posts and gravel boards, arched lattice-top panels, and handcrafted timber pergolas for outdoor dining.',
    details: [
      'Closeboard, featherboard & arched trellis panels',
      'Concrete slotted posts & gravel boards for longevity',
      'Custom timber pergolas & garden shed bases',
    ],
    ctaLabel: 'Get Fencing Quote',
    image: timberFencingConcretePosts,
    alt: 'Dark stained featherboard timber fence panels fitted with concrete posts and gravel boards along an artificial lawn',
  },
  {
    id: 'design-clearance',
    number: '06.',
    title: 'Full Garden Design & Makeovers',
    summary:
      'End-to-end outdoor transformations from site clearance and groundworks to multi-zone gardens with patios, lawns, pathways, and lighting.',
    details: [
      'Free initial design & planning consultation',
      'Complete waste clearance & ground re-grading',
      'Single dedicated team from start to finish',
    ],
    ctaLabel: 'Start Garden Design',
    image: gardenMakeoverPergolaTurf,
    alt: 'Multi-angle garden makeover showing sandstone patio, timber pergola, artificial lawn, and new boundary fencing',
  },
];

export const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  {
    id: 'pair-driveway',
    title: 'Charcoal Herringbone Driveway & Retaining Wall',
    location: 'Enfield, North London',
    summary:
      'From compacted sharp-sand screed and structural brick boundary walls to a laser-levelled charcoal herringbone driveway with crisp kerb edging.',
    beforeLabel: 'Sub-Base & Laying',
    afterLabel: 'Completed Driveway',
    beforeImage: drivewaySubbasePrep,
    afterImage: charcoalHerringboneDriveway,
    beforeAlt: 'Driveway preparation showing compacted sand screed bed and initial charcoal block paving installation',
    afterAlt: 'Completed charcoal herringbone block paved driveway with clean brick boundary walls',
  },
  {
    id: 'pair-garden',
    title: 'Curved Path, Brick Steps & Lawn Renovation',
    location: 'North London',
    summary:
      'Transforming bare earth and uneven turf into an articulated curved garden pathway, brick retaining steps, wood-effect terrace, and lush new lawn.',
    beforeLabel: 'Groundworks & Path Layout',
    afterLabel: 'Finished Garden',
    beforeImage: curvedGardenTransformation,
    afterImage: curvedBrickStepsTerrace,
    beforeAlt: 'Garden renovation in progress showing curved pathway installation across bare prepared soil',
    afterAlt: 'Completed garden with curved brick steps, wood-effect patio, curved path, and freshly laid lawn',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-01',
    title: 'Sleeper Borders & Lawn Sanctuary',
    category: 'Lawns & Turf',
    location: 'Enfield',
    materials: 'Natural Turf · Treated Sleepers · Indian Sandstone',
    description:
      'Full rear garden overhaul featuring freshly laid natural turf, raised timber sleeper beds, brick-edged border planting, and closeboard fencing.',
    image: lushLawnSleeperBorders,
    alt: 'Rear garden with lush green lawn, raised timber sleeper beds, sandstone terrace, and new closeboard fencing',
  },
  {
    id: 'gal-02',
    title: 'Curved Buff Sandstone Path',
    category: 'Patios & Stone',
    location: 'Barnet',
    materials: 'Buff Indian Sandstone · Charcoal Setts · Striped Turf',
    description:
      'Sweeping garden path crafted in calibrated buff sandstone with double charcoal cobble border beside an immaculate striped lawn.',
    image: curvedSandstoneGardenPath,
    alt: 'Curved sandstone walkway bordered with charcoal cobbles winding through a manicured green lawn',
  },
  {
    id: 'gal-03',
    title: 'Festoon Pergola & Sandstone Patio',
    category: 'Fencing & Pergolas',
    location: 'Southgate',
    materials: 'Grey Indian Sandstone · Pressure-Treated Timber',
    description:
      'Bespoke timber pergola strung with warm festoon lighting over a multi-size grey sandstone patio and landscaped lawn.',
    image: pergolaSandstonePatio,
    alt: 'Timber pergola with outdoor festoon lights above a grey sandstone patio and green lawn',
  },
  {
    id: 'gal-04',
    title: 'Herringbone Driveway & Diamond Inlay',
    category: 'Driveways',
    location: 'Enfield, EN1',
    materials: 'Grey & Red Block Paving · Curved Charcoal Step',
    description:
      'Front driveway in charcoal-grey herringbone paving accented with dual red-brick diamond inlays, matching brick wall, and rounded doorstep.',
    image: herringboneDiamondBrickWall,
    alt: 'Grey herringbone block paved driveway with red diamond inlay and curved charcoal doorstep',
  },
  {
    id: 'gal-05',
    title: 'Porcelain Terrace & Rendered Planters',
    category: 'Patios & Stone',
    location: 'Winchmore Hill',
    materials: 'Vitrified Grey Porcelain · ACO Drain · Painted Blockwork',
    description:
      'Contemporary large-format porcelain terrace engineered with flush linear ACO drainage and dark-slate rendered raised flowerbeds.',
    image: porcelainPatioPlanters,
    alt: 'Large format grey porcelain patio with linear drain and dark grey raised planters filled with red geraniums',
  },
  {
    id: 'gal-06',
    title: 'Circular Artificial Lawn & Block Edging',
    category: 'Lawns & Turf',
    location: 'Edmonton',
    materials: 'Premium Artificial Turf · Charcoal Kerb Setts',
    description:
      'Sculpted circular artificial lawn framed with a neat charcoal block-paving collar, gravel tree circle, and herringbone walkways.',
    image: circularArtificialLawnPaving,
    alt: 'Circular green artificial grass lawn framed by charcoal block paving and herringbone walkway',
  },
  {
    id: 'gal-07',
    title: 'Curved Brick Steps & Wood-Effect Patio',
    category: 'Steps & Walls',
    location: 'Palmers Green',
    materials: 'Wood-Effect Porcelain · Red Facing Brick · Arched Trellis',
    description:
      'Two-tier curved brick steps connecting a raised lawn and curved pathway down to a warm timber-plank porcelain patio.',
    image: curvedBrickStepsTerrace,
    alt: 'Curved brick garden steps and retaining wall opening onto a wood-effect porcelain terrace',
  },
  {
    id: 'gal-08',
    title: 'Charcoal Herringbone Front Court',
    category: 'Driveways',
    location: 'Cockfosters',
    materials: 'Charcoal Block Paving · Buff Kerb Border',
    description:
      'Expansive charcoal herringbone driveway bordered by contrasting buff blocks and newly pointed yellow-stock brick walls.',
    image: charcoalHerringboneDriveway,
    alt: 'Finished charcoal herringbone driveway flanked by buff brick boundary walls',
  },
  {
    id: 'gal-09',
    title: 'Rendered Retaining Wall & Slate Steps',
    category: 'Steps & Walls',
    location: 'Waltham Cross',
    materials: 'Grey Sandstone · Smooth Grey Render · Roll-On Turf',
    description:
      'Four-angle showcase of custom grey rendered retaining walls with white coping stones and inset sandstone steps up to the lawn.',
    image: greySandstoneStepsLawn,
    alt: 'Four-panel showcase of grey sandstone steps and rendered retaining wall bordering a green lawn',
  },
  {
    id: 'gal-10',
    title: 'Front Driveway & Rendered Pier Wall',
    category: 'Driveways',
    location: 'Enfield',
    materials: 'Charcoal Herringbone · Buff Block Trim · Pier Coping',
    description:
      'Full-width herringbone front driveway featuring a stepped buff border tracing the rendered boundary piers and black stone caps.',
    image: frontDrivewayRenderedWall,
    alt: 'Charcoal herringbone front driveway with buff border tracing a white rendered pier wall',
  },
  {
    id: 'gal-11',
    title: 'Indian Sandstone Sun Circle Patio',
    category: 'Patios & Stone',
    location: 'Chingford',
    materials: 'Mint & Charcoal Indian Sandstone Circle Kit',
    description:
      'Hand-set radiating sandstone sun-star medallion inlaid seamlessly into a warm multi-toned natural stone patio.',
    image: sandstoneSunCirclePatio,
    alt: 'Four views of an intricate golden and charcoal Indian sandstone sun circle patio medallion',
  },
  {
    id: 'gal-12',
    title: 'Heavy-Duty Featherboard Boundary Fencing',
    category: 'Fencing & Pergolas',
    location: 'Enfield',
    materials: 'Stained Featherboard · Concrete Posts & Gravel Boards',
    description:
      'Wind-resistant dark-stained featherboard panels installed between slotted concrete posts and concrete gravel boards.',
    image: timberFencingConcretePosts,
    alt: 'Dark timber featherboard fencing with concrete posts and gravel boards beside potted plants and artificial turf',
  },
  {
    id: 'gal-13',
    title: 'Diamond Block Driveway & Shingle Zone',
    category: 'Driveways',
    location: 'Cheshunt',
    materials: 'Brindle & Charcoal Block Paving · Golden Shingle',
    description:
      'Multi-zone garden combining herringbone brindle paving, a charcoal geometric diamond feature, and decorative golden gravel.',
    image: diamondInlayBlockDriveway,
    alt: 'Brindle block paved area with geometric charcoal diamond inlay leading into golden shingle and timber fence',
  },
  {
    id: 'gal-14',
    title: 'Country Cobbles Courtyard & Step',
    category: 'Driveways',
    location: 'Finchley',
    materials: 'Tumbled Country Cobbles · Charcoal Border Setts',
    description:
      'Seven-stage installation view of tumbled multi-tone country cobbles with raised step, ACO drain, and charcoal perimeter trim.',
    image: countryCobblesPaving,
    alt: 'Multi-panel progress and finished photos of tumbled country cobbles driveway and step installation',
  },
  {
    id: 'gal-15',
    title: 'Natural Crazy Paving & Brick Edging',
    category: 'Patios & Stone',
    location: 'Hadley Wood',
    materials: 'York-Style Natural Crazy Paving · Red Brick Soldier Course',
    description:
      'Hand-fitted irregular natural stone crazy paving framed cleanly against a lush lawn by a crisp red-brick soldier course.',
    image: naturalCrazyPavingLawn,
    alt: 'Natural grey stone crazy paving edged with red bricks beside a green lawn and trimmed hedges',
  },
  {
    id: 'gal-16',
    title: 'Red Brick Retaining Wall & Steps',
    category: 'Steps & Walls',
    location: 'Tottenham',
    materials: 'Red Facing Brick · Stone Pier Caps · Red Sandstone',
    description:
      'Sturdy brick retaining wall with capped piers and sandstone-topped steps framing a raised red sandstone patio.',
    image: brickRetainingWallSteps,
    alt: 'Red brick retaining wall with stone-capped pillars and sandstone steps beside a green lawn',
  },
  {
    id: 'gal-17',
    title: 'Rustic Copper-Slate Stone Terrace',
    category: 'Patios & Stone',
    location: 'Oakwood',
    materials: 'Multi-Tone Natural Slate · Precision Recessed Drain',
    description:
      'Richly textured bronze and blue-grey split slate slabs laid flush to house brickwork with custom-cut circular drain surround.',
    image: slateStoneTerrace,
    alt: 'Textured blue-grey and rust-toned natural slate patio laid neatly against brick house walls',
  },
  {
    id: 'gal-18',
    title: 'Tarmac Driveway with Curved Brick Kerb',
    category: 'Driveways',
    location: 'Potters Bar',
    materials: 'Hot-Rolled Black Tarmac · Brindle Block Edging',
    description:
      'Sweeping tarmacadam driveway bordered along both curves by double-course brindle block edging and a clean apron.',
    image: tarmacBrickBorderDriveway,
    alt: 'Curved black tarmac driveway bordered with neat brick block edging leading up to a residential garage',
  },
  {
    id: 'gal-19',
    title: 'Charcoal & Terracotta Diamond Driveway',
    category: 'Driveways',
    location: 'Enfield',
    materials: 'Charcoal Herringbone · Terracotta Border & Diamond',
    description:
      'Bold charcoal herringbone driveway framed with a double terracotta border and central concentric diamond motif.',
    image: charcoalRedDiamondDriveway,
    alt: 'Charcoal herringbone block driveway featuring a terracotta diamond centrepiece and matching brick border',
  },
  {
    id: 'gal-20',
    title: 'Pergola, Patio & Turf Multi-View Makeover',
    category: 'Fencing & Pergolas',
    location: 'North London',
    materials: 'Sandstone · Concrete Post Fencing · Natural & Artificial Turf',
    description:
      'Four-panel showcase of complete back-garden renovations including pergola dining terraces, white decorative stone corners, and fencing.',
    image: gardenMakeoverPergolaTurf,
    alt: 'Four-panel collage showing pergola patio, timber bench, concrete post fencing, and lush green lawns',
  },
  {
    id: 'gal-21',
    title: 'Curved Garden Pathway Transformation',
    category: 'Lawns & Turf',
    location: 'Palmers Green',
    materials: 'Curved Paving · Topsoil Grading · Fresh Turf',
    description:
      'Before-and-after garden sequence capturing raw soil preparation, curved red path laying, and lush finished turf.',
    image: curvedGardenTransformation,
    alt: 'Four-panel transformation showing garden groundworks, curved path construction, and finished green lawn',
  },
  {
    id: 'gal-22',
    title: 'Herringbone Driveway & Wall Build',
    category: 'Driveways',
    location: 'Enfield',
    materials: 'Charcoal Block Paving · Buff Diamond Inlay · Facing Brick',
    description:
      'Full build progression from sharp sand screeding and new brick wall construction to finished herringbone paving with diamond inlay.',
    image: herringboneDrivewayCollage,
    alt: 'Multi-panel collage showing driveway sand preparation, brick wall construction, and completed herringbone paving',
  },
  {
    id: 'gal-23',
    title: 'Sub-Base Sand Screeding & Block Laying',
    category: 'Steps & Walls',
    location: 'Enfield',
    materials: 'Compacted Sharp Sand · Charcoal Blocks · Brick Wall',
    description:
      'Precision sub-base preparation and sharp sand screeding prior to final compaction and kiln-dried sand jointing.',
    image: drivewaySubbasePrep,
    alt: 'Driveway installation in progress with levelled sand bed, newly built brick wall, and charcoal blocks being laid',
  },
];

export const OPENING_HOURS = [
  { day: 'Monday – Friday', hours: '8:00 AM – 8:00 PM', note: 'Full site surveys & quotes' },
  { day: 'Saturday', hours: '9:00 AM – 7:00 PM', note: 'Weekend consultations' },
  { day: 'Sunday', hours: '10:00 AM – 5:00 PM', note: 'Free advice & enquiries' },
];
