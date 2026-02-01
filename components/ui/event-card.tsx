"use client";

import React from "react";
import { CardBody, CardContainer, CardItem } from "./3d-card";

type EventCardProps = {
  title: string;
  description: string;
  image: string;
  primaryAction?: string;
  secondaryAction?: string;
};

export default function EventCard({
  title,
  description,
  image,
  primaryAction = "Register",
  secondaryAction = "Know More",
}: EventCardProps) {
  return (
    <CardContainer className="inter-var">
      <CardBody
        className="
        relative group/card
        bg-[#111111]
        border border-white/10
        rounded-xl p-6
        w-full h-full
        flex flex-col
        transition-all duration-300
        overflow-hidden
        "
      >

        {/* ✨ LARGE SOFT GOLD CORNER AURA */}
        <div
        className="
        pointer-events-none
        absolute -top-48 -right-48
        h-[32rem] w-[32rem]
        rounded-full

        bg-[#C9A24D]/30
        blur-[120px]

        scale-0
        group-hover/card:scale-100

        transition-transform duration-500 ease-out
        will-change-transform
        "
        />

        {/* CONTENT */}
        <CardItem className="relative z-10 text-xl font-bold text-white">
          {title}
        </CardItem>

        <CardItem
          as="p"
          className="relative z-10 text-neutral-400 text-sm mt-2"
        >
          {description}
        </CardItem>

        {/* IMAGE (keeps 3D pop) */}
        <CardItem
          translateZ="100"
          rotateX={20}
          rotateZ={-10}
          className="relative z-10 w-full mt-4"
        >
          <img
            src={image}
            height="1000"
            width="1000"
            className="h-60 w-full object-cover rounded-xl"
            alt={title}
          />
        </CardItem>

        {/* ACTIONS */}
        <div className="relative z-10 flex justify-between items-center mt-auto pt-6">
          <CardItem
            as="button"
            className="text-xs text-neutral-300 hover:text-white transition"
          >
            {secondaryAction} →
          </CardItem>

          <CardItem
            as="button"
            className="
            px-4 py-2 rounded-full
            bg-white text-black
            text-xs font-semibold
            hover:bg-[#C9A24D]
            transition-colors
            "
          >
            {primaryAction}
          </CardItem>
        </div>

      </CardBody>
    </CardContainer>
  );
}