"use client";

import { useState } from "react";

import { certificationsConfig } from "@/config/certifications.config";

import CertificationCard from "./CertificationCard";
import CertificateViewer from "./CertificateViewer";

const { credentials, accessibility } =
  certificationsConfig;

const totalCredentials = credentials.length;

export default function CertificationsGallery() {
  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const activeCredential =
    activeIndex !== null
      ? credentials[activeIndex] ?? null
      : null;

  function openCertificate(index: number) {
    if (
      !Number.isInteger(index) ||
      index < 0 ||
      index >= totalCredentials
    ) {
      return;
    }

    setActiveIndex(index);
  }

  function closeCertificate() {
    setActiveIndex(null);
  }

  function showPreviousCertificate() {
    if (totalCredentials <= 1) return;

    setActiveIndex((currentIndex) => {
      if (currentIndex === null) return null;

      return (
        (currentIndex - 1 + totalCredentials) %
        totalCredentials
      );
    });
  }

  function showNextCertificate() {
    if (totalCredentials <= 1) return;

    setActiveIndex((currentIndex) => {
      if (currentIndex === null) return null;

      return (
        (currentIndex + 1) % totalCredentials
      );
    });
  }

  return (
    <>
      {/* Credential gallery */}
      <div
        role="group"
        aria-label={accessibility.galleryLabel}
        className="mx-auto grid w-full min-w-0 max-w-[1320px] grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4 lg:gap-4"
      >
        {credentials.map((credential, index) => (
          <CertificationCard
            key={credential.id}
            credential={credential}
            onView={() => openCertificate(index)}
          />
        ))}
      </div>

      {/* Shared certificate viewer */}
      <CertificateViewer
        credential={activeCredential}
        activeIndex={activeIndex ?? 0}
        totalCredentials={totalCredentials}
        onClose={closeCertificate}
        onPrevious={showPreviousCertificate}
        onNext={showNextCertificate}
        onSelect={openCertificate}
      />
    </>
  );
}