import ImageSron from '../assets/images/project/sron.png'
import ImageNovaPortfolio from '../assets/images/project/nova-portfolio.png'
import ImageSentivox from '../assets/images/project/sentivox.png'
import ImageFreeQR from '../assets/images/project/free-qr.png'
import ImageSJAzureTheme from '../assets/images/project/sj-azure-theme.png'

import ImageGithub from '../assets/svgs/github.svg'
import ImageEye from '../assets/svgs/eye.svg'
import ImageDownload from '../assets/svgs/download.svg'
import ImageBook from '../assets/svgs/book.svg'

import {
  SiCplusplus,
  SiC,
  SiLlvm,
  SiLinux,
  SiGnubash,
  SiCplusplusHex,
  SiLlvmHex,
  SiGnubashHex,
  SiNextdotjs,
  SiNextdotjsHex,
  SiSupabase,
  SiSupabaseHex,
  SiBun,
  SiReact,
  SiReactHex,
  SiTailwindcss,
  SiTailwindcssHex,
  SiTypescript,
  SiTypescriptHex,
  SiPnpmHex,
  SiVercelHex,
  SiPnpm,
  SiVercel,
  SiRender,
  SiRenderHex,
  SiPython,
  SiPythonHex,
  SiFastapi,
  SiFastapiHex,
  SiVite,
  SiViteHex
} from '@icons-pack/react-simple-icons'

import ElysiajsImg from '../svgs/Elysiajs'
import RedisImg from '../svgs/RedisImg'
import { CURRENT_THEME } from './theme'
import VscodeImg from '../svgs/VscodeImg'
import MicrosoftImg from '../svgs/Microsoft'

export const DATA_PROJECTS_HEADER = {
  title: 'Projects',
  description:
    'My projects makes use of vast variety of latest technology tools. My best experience is to write compilers, interpreters and full stack applications.'
} as const

export const DATA_PROJECTS = [
  {
    title: 'SRON',
    icon: ImageSron,
    description:
      'Developed a high-performance, cross-platform programming language from scratch which provides 90+ built-in functions, 101 keywords and 9 data types achieving extremely fast runtime speed. Engineered compiler and interpreter from scratch using C++ (GCC & Clang) providing features like automatic garbage collection, file manipulation, cross-platform binary bytecode, low memory usage and much more. Released 6 stable versions (latest: v2.3, Jan 2026) with cross-platform compatibility for Windows and Linux, ensuring 100% consistent behavior across operating systems. Developed a Vscode extension and wrote extensive technical documentation with 100+ sample programs and tutorials, making the language easy to use for developers of all skill levels.',
    techStack: [
      (size: number) => <SiC size={size} color="#5d82acff" />,
      (size: number) => <SiCplusplus size={size} color={SiCplusplusHex} />,
      (size: number) => <SiLlvm size={size} color={SiLlvmHex} />,
      (size: number) => <SiLinux size={size} color={CURRENT_THEME.dark} />,
      (size: number) => <SiGnubash size={size} color={SiGnubashHex} />
    ],
    links: [
      {
        text: 'GitHub',
        url: 'https://github.com/saksham-joshi/SRON',
        icon: ImageGithub
      },
      {
        text: 'Docs',
        url: 'https://sron.gitbook.io/docs',
        icon: ImageBook
      },
      {
        text: 'Download',
        url: 'https://sronlang.github.io/download.html',
        icon: ImageDownload
      }
    ]
  },
  {
    title: 'Senti-Vox',
    icon: ImageSentivox,
    description:
      'Developed a full stack, high-performance, distributed and multi-service platform for multilingual text and sentiment analysis using Bun, Elysia.js, Next.js, Express.js, Node.js, Redis and PostgreSQL. Curated 1.4 Million+ sentiment labeled dataset of languages like English, Hindi, Marathi and Tamil. Achieved <10 ms latency even for analysis of large sized multi-lingual text with token rate limiting using Redis. API verifies the API Key and then analyzes the text and returns the JSON containing the sentiment, positive score, negative score, keywords, SVG word cloud, positive and negative word lists.',
    techStack: [
      (size: number) => <SiNextdotjs size={size} color={SiNextdotjsHex} />,
      (size: number) => <SiSupabase size={size} color={SiSupabaseHex} />,
      (size: number) => <SiBun size={size} color="#ff34a4ff" />,
      (size: number) => ElysiajsImg(size),
      (size: number) => RedisImg(size),
      (size: number) => <SiRender size={size} color={SiRenderHex} />
    ],
    links: [
      {
        text: 'GitHub',
        url: 'https://github.com/saksham-joshi/SentiVox',
        icon: ImageGithub
      },
      {
        text: 'View',
        url: 'https://sentivox.sakshamjoshi.com',
        icon: ImageEye
      }
    ]
  },
  {
    title: 'FreeQR',
    icon: ImageFreeQR,
    description:
      'Generate free unlimited QR codes with custom colors and designs! Paste a link, choose the pattern, corner frames, corner dots, colors (solid or gradient), background (or transparent), a center picture, the image size and margins, then download it as SVG, PNG or JPG.',
    techStack: [
      (size: number) => <SiFastapi size={size} color={SiFastapiHex} />,
      (size: number) => <SiPython size={size} color={SiPythonHex} />,
      (size: number) => <SiReact size={size} color={SiReactHex} />,
      (size: number) => <SiVite size={size} color={SiViteHex} />
    ],
    links: [
      {
        text: 'GitHub',
        url: 'https://github.com/saksham-joshi/FreeQR',
        icon: ImageGithub
      },
      {
        text: 'View',
        url: 'https://freeqr.sakshamjoshi.com',
        icon: ImageEye
      }
    ]
  },
  {
    title: 'SJ Azure Theme',
    icon: ImageSJAzureTheme,
    description:
      'A lightweight, optimized VS Code color theme extension featuring a collection of beautiful, eye-friendly, and psychologically relaxing themes. Includes three distinct color themes: Azure, Dark Purple, and Cyberpunk. Published on the Visual Studio Marketplace with 100+ downloads and a 5-star rating.',
    techStack: [(size: number) => VscodeImg(size), (size: number) => MicrosoftImg(size)],
    links: [
      {
        text: 'GitHub',
        url: 'https://github.com/saksham-joshi/SJ-Theme-VsCode',
        icon: ImageGithub
      },
      {
        text: 'Download',
        url: 'https://marketplace.visualstudio.com/items?itemName=SAKSHAMJOSHI.sj-azure-theme',
        icon: ImageDownload
      }
    ]
  },
  {
    title: 'NovaPortfolio',
    icon: ImageNovaPortfolio,
    description:
      'Developed a fully responsive React.js portfolio template with 15+ color themes for software developers with many sections including skills, projects, experience, and resume viewer functionality. Designed multi-file configuration system for easy customization, enabling developers to deploy personalized portfolios in minutes with their favourite themes.',
    techStack: [
      (size: number) => <SiReact size={size} color={SiReactHex} />,
      (size: number) => <SiTailwindcss size={size} color={SiTailwindcssHex} />,
      (size: number) => <SiTypescript size={size} color={SiTypescriptHex} />,
      (size: number) => <SiPnpm size={size} color={SiPnpmHex} />,
      (size: number) => <SiVercel size={size} color={SiVercelHex} />
    ],
    links: [
      {
        text: 'GitHub',
        url: 'https://github.com/saksham-joshi/NovaPortfolio',
        icon: ImageGithub
      },
      {
        text: 'View',
        url: 'https://www.sakshamjoshi.com',
        icon: ImageEye
      }
    ]
  }
] as const
