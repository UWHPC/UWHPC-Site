/**
 * Single source of truth for site-wide facts.
 *
 * Metadata, JSON-LD, and the sitemap all describe the same entity, and search
 * engines cross-check them against each other. Keeping the values here means
 * they cannot drift apart.
 */

export const SITE_URL = "https://uwhpc.com";

/** What the team goes by, and what should appear in titles and nav. */
export const SITE_NAME = "UWHPC";

/** The full branded name. Note: "UW", not "University of Waterloo". */
export const SITE_FULL_NAME = "UW High Performance Computing";

/** Meta + OpenGraph description. Mirrors the Sedra directory positioning. */
export const SITE_TAGLINE =
  "A student design team at the University of Waterloo that designs and builds high-performance software for computationally intensive workloads.";

/**
 * The long-form description, used as the schema `description`.
 *
 * Written to stand alone: retrieval may surface this paragraph with no
 * surrounding context, so it names the org, its abbreviation, its parent, its
 * location, and its domains in a single self-contained chunk. Sentences two
 * and three track the official Sedra directory entry closely on purpose —
 * matching text across the canonical source and this site is an entity
 * signal, not duplicate content.
 */
export const SITE_ABOUT =
  "UWHPC (UW High Performance Computing) is a student design team based at the Sedra Student Design Centre at the University of Waterloo in Waterloo, Ontario, Canada. The team designs and builds high-performance software for computationally intensive workloads. Through hands-on engineering projects, members work across scientific computing, machine learning infrastructure, compilers, distributed systems, and performance engineering.";

export const CONTACT_EMAIL = "info@uwhpc.com";

/** Canonical UW directory entry. Our strongest third-party authority link. */
export const SEDRA_URL =
  "https://uwaterloo.ca/sedra-student-design-centre/catalogs/directory-teams/uw-high-performance-computing-uwhpc";

export const SOCIAL_LINKS = {
  github: "https://github.com/UWHPC",
  linkedin: "https://www.linkedin.com/company/uw-hpc/",
  instagram: "https://www.instagram.com/uw.hpc/",
  x: "https://x.com/uw_hpc",
  discord: "https://discord.gg/Q54uuaWvhA",
} as const;

export type Project = {
  slug: string;
  title: string;
  /** Homepage copy: what it does, why it is interesting, where it stands. */
  what: string;
  why: string;
  progress: string;
  /** Full name, when the title is an acronym or codename. */
  subtitle?: string;
  description: string;
  tags: string[];
  status: string;
  leads?: string[];
  href?: string;
  /** Current flagship work, shown large with its own visual. */
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    title: "BATS",
    slug: "bats",
    what: "BATS combines signals from an array of sensors to pick out particular directions. Radio telescopes use this to observe several parts of the sky at once.",
    why: "Forming many beams is a large matrix multiplication, which GPU tensor cores do well. Splitting it across GPUs is harder, because the best division depends on where the data sits and how the GPUs connect.",
    progress: "We’re building it now, along with a planner that decides how to divide each workload.",
    subtitle: "Beamforming Across Tensor-core Systems",
    description:
      "Beamforming combines sensor signals to pick out a particular direction. Radio telescopes use it to observe several parts of the sky at once. We’re building a system that computes many beams in parallel on GPU tensor cores. Its planner decides how to divide the work based on where the data sits and how the GPUs connect.",
    tags: ["CUDA", "Tensor cores", "Multi-GPU"],
    status: "In Progress",
    leads: ["Alyan Salamat", "Shpat Sahiti"],
    featured: true,
  },
  {
    title: "Maverick",
    slug: "maverick",
    what: "Maverick examines the shape of a graph, then chooses how to run neural network inference on it.",
    why: "Two graphs with the same number of edges can take very different amounts of time. A few highly connected nodes can leave much of a GPU idle.",
    progress: "We’re building it now, and measuring it against TorchInductor, PyTorch’s compiler.",
    subtitle: "Topology-aware GPU execution of graph neural networks",
    description:
      "Two graphs with the same number of edges can take very different amounts of time to process. A few highly connected nodes can leave much of a GPU idle. Maverick examines each graph once to choose how to run inference. We compare it with TorchInductor and include the time spent analyzing the graph.",
    tags: ["PyTorch", "Triton", "GNNs"],
    status: "In Progress",
    leads: ["James Redekopp", "Vijay Goyal"],
    featured: true,
  },
  {
    title: "XPU",
    slug: "xpu",
    what: "XPU lets the same memory, data layout and math code compile for both CPUs and NVIDIA GPUs.",
    why: "The two want their data arranged differently, so code written for one rarely suits the other. XPU handles the difference once, for all of our projects.",
    progress: "The library works, and our Monte Carlo simulation is built on it. The API is still changing.",
    description:
      "We use XPU across our projects to share memory management and math code between CPUs and NVIDIA GPUs. The header-only C++23 library provides buffers and data layouts for both platforms. It also supports parallel CPU loops with OpenMP and SIMD, and kernel launches with CUDA.",
    tags: ["C++23", "CUDA", "OpenMP"],
    status: "In Progress",
    href: "https://github.com/UWHPC/xpu",
    featured: true,
  },
  {
    title: "Variational Monte Carlo",
    slug: "variational-monte-carlo",
    what: "Our simulation estimates the ground-state energy of a uniform electron gas by sampling where its electrons could be.",
    why: "Every electron affects every other, so exact solutions are out of reach for all but the smallest systems. Sampling makes the problem tractable and suits a GPU well.",
    progress: "The simulation runs on CPUs and GPUs and reports its own statistical uncertainty. We’re now checking it against published results.",
    description:
      "Our CUDA C++ simulation estimates the ground-state energy of a uniform electron gas. It samples electron positions with the Metropolis algorithm using a Slater determinant and a Padé–Jastrow factor. We group correlated samples into blocks to estimate the uncertainty in the result.",
    tags: ["CUDA C++", "Monte Carlo", "Many-body physics"],
    status: "In Progress",
    href: "https://github.com/UWHPC/Variational-Monte-Carlo",
    featured: true,
  },
];

export type SponsorTier = "Diamond" | "Gold" | "Silver" | "Bronze";

/** Highest first. Tiers with no sponsors are skipped when rendering. */
export const SPONSOR_TIERS: SponsorTier[] = ["Diamond", "Gold", "Silver", "Bronze"];

export type Sponsor = {
  name: string;
  tier: SponsorTier;
  /** White-on-transparent logo in /public/sponsors. */
  logo: string;
  logoWidth: number;
  logoHeight: number;
  /** Width in px at Gold size, chosen so logos carry equal visual weight. */
  displayWidth: number;
  href: string;
};

export const SPONSORS: Sponsor[] = [
  {
    name: "Jane Street",
    tier: "Gold",
    logo: "/sponsors/jane-street.png",
    logoWidth: 529,
    logoHeight: 146,
    displayWidth: 164,
    href: "https://www.janestreet.com",
  },
  {
    name: "Hudson River Trading",
    tier: "Gold",
    logo: "/sponsors/hrt-mono.svg",
    logoWidth: 100,
    logoHeight: 58,
    displayWidth: 84,
    href: "https://www.hudsonrivertrading.com",
  },
];

/**
 * The five domains from the official Sedra directory entry, which is the
 * source of truth for how the team is described. Order matches the directory.
 */
export const FOCUS_AREAS = [
  {
    title: "Scientific Computing",
    desc: "Numerical methods and simulation for physics and the computational sciences, including Monte Carlo techniques and large-scale numerical workloads that have to run fast enough to be useful.",
  },
  {
    title: "Machine Learning Infrastructure",
    desc: "The systems layer beneath the models: data and training pipelines, GPU utilization, and the throughput and memory limits that decide how quickly experiments can actually run.",
  },
  {
    title: "Compilers",
    desc: "How source becomes fast machine code. Intermediate representations, optimization passes, code generation, and understanding compiler behaviour well enough to know when hand-tuning is worth it.",
  },
  {
    title: "Distributed Systems",
    desc: "Splitting work across many machines with MPI and related tooling, and handling the coordination, communication, and failure behaviour that comes with it.",
  },
  {
    title: "Performance Engineering",
    desc: "Profiling real workloads to find bottlenecks, then closing them with vectorization, cache-aware tuning, and low-level work in C, C++, and Rust.",
  },
] as const;

/** Sections on /team, in page order. */
export const TEAM_GROUPS = ["Founders", "Directors", "Core Members"] as const;
export type TeamGroup = (typeof TEAM_GROUPS)[number];

export type TeamMember = {
  name: string;
  role: string;
  group: TeamGroup;
  /** Only published profiles appear in the directory. */
  linkedin?: string;
  portfolio?: string;
  /** Photos are no longer shown on /team; kept for the unused home preview. */
  image?: string;
  imageClassName?: string;
};

export const TEAM: TeamMember[] = [
  {
    name: "James Redekopp",
    linkedin: "https://www.linkedin.com/in/tesselland/",
    portfolio: "https://www.redekopp.dev",
    group: "Founders",
    role: "Founder",
    image: "/team/james1.jpg",
    imageClassName: "object-cover object-[50%_28%]",
  },
  {
    name: "Karl Keshavarzi",
    linkedin: "https://www.linkedin.com/in/karl-keshavarzi/",
    portfolio: "https://karlkes.uwce.ca",
    group: "Founders",
    role: "Founder",
    image: "/team/karl.png",
    imageClassName: "object-cover object-[50%_28%]",
  },
  {
    name: "Rita Bhowmik",
    linkedin: "https://www.linkedin.com/in/ritabhowmik/",
    portfolio: "https://ritabhowmik.vercel.app",
    group: "Directors",
    role: "Growth & Operations Director",
    image: "/team/rita-bhowmik.png",
    imageClassName: "object-cover object-center",
  },
  {
    name: "Shpat Sahiti",
    linkedin: "https://www.linkedin.com/in/shpatsahiti/",
    portfolio: "https://shsahiti.github.io/portfolio/",
    group: "Directors",
    role: "Founding Project Manager",
    image: "/team/shpat.png",
    imageClassName: "object-cover object-center",
  },
  {
    name: "Alyan Salamat",
    linkedin: "https://www.linkedin.com/in/alyansal/",
    portfolio: "https://alyansal.github.io/alyan-salamat/",
    group: "Directors",
    role: "Founding Project Manager",
    image: "/team/alyan.png",
    imageClassName: "object-cover object-[50%_22%]",
  },
  {
    name: "Julian Salvador",
    linkedin: "https://www.linkedin.com/in/julian-salvador727/",
    portfolio: "https://www.juliansalvador.com",
    group: "Directors",
    role: "Partnerships Director & Core Developer",
    image: "/team/julian.png",
    imageClassName: "object-cover object-center",
  },
  {
    name: "Vijay Goyal",
    linkedin: "https://www.linkedin.com/in/vijay-goyal7/",
    portfolio: "https://www.vijaygoyal.dev",
    group: "Directors",
    role: "Founding Project Manager",
  },
  {
    name: "Adam Kamel",
    linkedin: "https://www.linkedin.com/in/adamkamel/",
    portfolio: "https://akamel.dev",
    group: "Directors",
    role: "Founding Project Manager",
  },
  {
    name: "Calo Zheng",
    linkedin: "https://www.linkedin.com/in/calo-zheng/",
    group: "Core Members",
    role: "Core Member",
  },
  {
    name: "Colin Cai",
    linkedin: "https://www.linkedin.com/in/colin-cai-634689449/",
    portfolio: "https://creative0708.github.io/resume/",
    group: "Core Members",
    role: "Core Member",
  },
  {
    name: "Aayush Sood",
    linkedin: "https://www.linkedin.com/in/soodaayush/",
    portfolio: "https://www.aayushsood.com/",
    group: "Core Members",
    role: "Core Member",
  },
  {
    name: "Qinkai Li",
    linkedin: "https://www.linkedin.com/in/qinkai-li-40198b31a/",
    portfolio: "https://batteryspecial.xyz",
    group: "Core Members",
    role: "Core Member",
  },
];
