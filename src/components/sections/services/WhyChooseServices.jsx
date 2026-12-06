
import {
  Target,
  ClipboardCheck,
  MessageCircle,
  Layers,
} from "lucide-react";

import "./WhyChooseServices.css";

const benefits = [
  {
    icon: Target,
    title: "Accurate Detailing",
    description: "Precise reinforcement details for reliable execution.",
  },
  {
    icon: ClipboardCheck,
    title: "Clear Drawings",
    description: "Well-organised drawings and schedules.",
  },
  {
    icon: MessageCircle,
    title: "Project Coordination",
    description: "Consistent communication and technical support.",
  },
  {
    icon: Layers,
    title: "Complete Solutions",
    description: "Integrated detailing, estimation, and site support.",
  },
];

function WhyChooseServices() {
  return (
    <section className="why-services">
      <div className="why-services__container">

        <div className="why-services__heading">
          <span>WHY PAMYLKA</span>
          <h2>Why work with us?</h2>
          <p>
            Practical engineering solutions backed by accuracy,
            clarity, and dependable support.
          </p>
        </div>

        <div className="why-services__grid">
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <div className="why-services__item" key={item.title}>
                <Icon size={25} strokeWidth={1.7} />

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseServices;
