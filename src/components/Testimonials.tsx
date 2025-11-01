// src/components/Testimonials.tsx
'use client';

import Image from "next/image";
import { cn } from "@/lib/utils";
import Marquee from "@/components/ui/marquee";

const reviews = [
  {
    name: "Ana Silva",
    username: "@anasilva",
    body: "O atendimento foi incrível e muito humano. Sou muito grata por todo o apoio que recebi.",
    img: "https://avatar.vercel.sh/ana",
  },
  {
    name: "Carlos Souza",
    username: "@carlossouza",
    body: "Profissionais dedicados que realmente se importam com o nosso bem-estar. Recomendo a todos!",
    img: "https://avatar.vercel.sh/carlos",
  },
  {
    name: "Mariana Lima",
    username: "@marilima",
    body: "Encontrei aqui o suporte que precisava para seguir em frente. Uma equipe nota mil!",
    img: "https://avatar.vercel.sh/mariana",
  },
  {
    name: "João Pereira",
    username: "@joaopereira",
    body: "A ONG mudou a minha vida. O cuidado e a atenção que recebi foram essenciais.",
    img: "https://avatar.vercel.sh/joao",
  },
  {
    name: "Fernanda Costa",
    username: "@fernandacosta",
    body: "Um trabalho sério e de muito impacto. Fico feliz em ver a dedicação de todos.",
    img: "https://avatar.vercel.sh/fernanda",
  },
  {
    name: "Ricardo Alves",
    username: "@ricardoalves",
    body: "Só tenho a agradecer por todo o cuidado. A equipe é fantástica e muito competente.",
    img: "https://avatar.vercel.sh/ricardo",
  },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({
  img,
  name,
  username,
  body,
}: {
  img: string;
  name: string;
  username: string;
  body: string;
}) => {
  return (
    <figure
      className={cn(
        "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <Image className="rounded-full" width="32" height="32" alt={name} src={img} />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  );
};

const Testimonials = () => {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-lg bg-background py-12">
      <h3 className="text-3xl font-bold text-green-800 mb-8 text-center">O que nossos pacientes dizem</h3>
      <Marquee pauseOnHover className="[--duration:20s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r"></div>
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l"></div>
    </div>
  );
};

export default Testimonials;
