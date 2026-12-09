import type { ComponentType } from "react";
import { Code2, Database } from "lucide-react";
import {
  SiPython, SiC, SiCplusplus, SiJavascript, SiTypescript, SiGo, SiRust, SiGnubash,
  SiReact, SiNextdotjs, SiNodedotjs, SiTailwindcss, SiFastapi, SiFlask,
  SiPytorch, SiTensorflow, SiScikitlearn, SiNumpy, SiPandas, SiOpencv, SiJupyter, SiHuggingface,
  SiDocker, SiGit, SiGithub, SiLinux, SiVercel, SiKubernetes, SiFigma, SiCmake, SiArduino, SiRaspberrypi,
  SiPostgresql, SiMysql, SiMongodb, SiRedis, SiSqlite, SiKeras, SiGooglecolab,
} from "react-icons/si";

type IconCmp = ComponentType<{ className?: string; size?: number | string }>;

export const ICONS: Record<string, IconCmp> = {
  python: SiPython, c: SiC, cpp: SiCplusplus, javascript: SiJavascript, typescript: SiTypescript,
  go: SiGo, rust: SiRust, bash: SiGnubash, sql: Database,
  react: SiReact, nextjs: SiNextdotjs, nodejs: SiNodedotjs, tailwind: SiTailwindcss,
  fastapi: SiFastapi, flask: SiFlask,
  pytorch: SiPytorch, tensorflow: SiTensorflow, keras: SiKeras, scikitlearn: SiScikitlearn, numpy: SiNumpy,
  pandas: SiPandas, opencv: SiOpencv, jupyter: SiJupyter, huggingface: SiHuggingface,
  docker: SiDocker, git: SiGit, github: SiGithub, linux: SiLinux, vercel: SiVercel,
  kubernetes: SiKubernetes, figma: SiFigma, cmake: SiCmake, arduino: SiArduino, raspberrypi: SiRaspberrypi,
  colab: SiGooglecolab,
  postgresql: SiPostgresql, mysql: SiMysql, mongodb: SiMongodb, redis: SiRedis, sqlite: SiSqlite,
};

const ALIASES: Record<string, string> = {
  ccpp: "cpp", cplusplus: "cpp", js: "javascript", ts: "typescript", golang: "go", shell: "bash",
  reactjs: "react", next: "nextjs", node: "nodejs", tailwindcss: "tailwind", sklearn: "scikitlearn",
  postgres: "postgresql", mongo: "mongodb", hf: "huggingface", k8s: "kubernetes", rpi: "raspberrypi",
  torch: "pytorch", tf: "tensorflow", googlecolab: "colab", googlecolaboratory: "colab",
};

const norm = (key: string) =>
  key.toLowerCase().replace(/\+/g, "p").replace(/#/g, "sharp").replace(/[^a-z0-9]/g, "");
const resolve = (key: string): IconCmp | undefined => {
  const k = norm(key);
  return ICONS[k] ?? ICONS[ALIASES[k]];
};

/** true if the skill has a real brand icon (otherwise render it as a concept pill) */
export const hasIcon = (key: string) => !!resolve(key);
/** never throws: unknown keys fall back to the generic Code2 icon */
export const getIcon = (key: string): IconCmp => resolve(key) ?? Code2;