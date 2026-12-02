import SectionTitle from "../ui/SectionTitle";
import CompanyIdentity from "../ui/CompanyIdentity";
import { educationHistory } from "../../data/education";
import TimelineItem from "../ui/TimelineItem";

export default function Education() {
  return (
    <div className="w-full mx-auto max-w-6xl xl:px-36 lg:px-20 md:px-10 bg-surface py-24">
      <SectionTitle tag="Education" title="Where I've learned and grown" />

      <div className="w-full">
        {educationHistory.map((item, index) => (
          <TimelineItem
            key={item.id}
            isLast={index === educationHistory.length - 1}
          >
            <CompanyIdentity
              logo={item.logo}
              name={item.institution}
              location={item.location}
              url={item.url}
            />

            <div className="mt-4 w-full flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold text-text-primary">
                {item.degree}
              </h3>

              <span className="text-sm text-text-muted">{item.duration}</span>
            </div>
          </TimelineItem>
        ))}
      </div>
    </div>
  );
}
