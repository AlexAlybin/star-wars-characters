"use client";

import React from "react";
import Image from "next/image";
import styles from "./PlanetDetailsModal.module.css";
import { Planet } from "@/app/types";

export default function PlanetDetailsModal({ planet, onClose }: { planet: Planet | null; onClose: () => void }) {
    if (!planet) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div
                className={styles.modal}
                onClick={(e) => e.stopPropagation()}
            >
                <Image
                    className={styles.logo}
                    src="/planet.svg"
                    alt="Planet logo"
                    width={250}
                    height={250}
                    priority
                />
                <h2>{planet.name}</h2>

                <div className={styles.content}>
                    <ul>
                        <li><strong>Climate:</strong> {planet.climate}</li>
                        <li><strong>Diameter:</strong> {planet.diameter}</li>
                        <li><strong>Population:</strong> {planet.population}</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
