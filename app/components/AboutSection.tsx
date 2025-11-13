import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-8 overflow-hidden">
      {/* ✅ Image de fond contenue uniquement dans cette section */}
      <Image
        src="/assets/bg-images/online-school-equipment-home (1).jpg"
        alt="Background"
        fill
        className="absolute inset-0 object-cover -z-10"
        priority
      />

      <h2 className="mb-6 text-4xl font-bold text-white">À propos de moi</h2>

      <div className="flex justify-between w-full max-w-6xl px-11 gap-8 text-gray-200">
        <span className="w-[400px] flex-shrink-0">
          <Image
            src="/assets/card_DGZ.svg"
            alt="image de présentation"
            width={400}
            height={350}
          />
        </span>

        <span className="flex-1 leading-relaxed">
          Jomor Design est une agence de design spécialisée dans les expériences
          digitales. Avec chacun de nos clients, nous faisons preuve d’une grande
          passion pour la résolution créative de problèmes — que nous transformons
          en expériences uniques et mémorables.
        </span>
      </div>

      <p className="max-w-2xl text-center text-gray-400 mt-10">
        Ici, vous pouvez parler de votre mission, de vos valeurs ou de ce que
        représente votre travail.
      </p>
    </section>
  );
}
