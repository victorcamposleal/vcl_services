import { Card } from "@/components/ui/card";
import { Briefcase, GraduationCap } from "lucide-react";

const roles = [
  {
    title: "Project Manager, Business Process Optimization",
    company: "Destinus",
    period: "May 2026 – Present",
    location: "Netherlands (remote)",
    highlights: [
      "Coordinate engineering and procurement teams across Spain, the Netherlands and Switzerland on a procurement tracker connecting Jira with Microsoft Dynamics 365 Finance & Operations.",
      "Lead user acceptance testing, defect triage and adoption reporting for the tracker after go-live.",
    ],
  },
  {
    title: "Business Analyst",
    company: "Sibelco Group",
    period: "January 2021 – April 2026",
    location: "Antwerp (remote)",
    highlights: [
      "Led the SAP Commerce Cloud B2B rollout across 11 European countries, supporting more than 40 manufacturing plants.",
      "Automated 46% of email-based purchase orders through a workflow connecting Salesforce, SAP S/4HANA and Azure services.",
      "Led requirements workshops and supported testing, cutover, go-live and training.",
    ],
  },
  {
    title: "Supply Chain Analyst",
    company: "HP",
    period: "November 2017 – November 2019",
    location: "Barcelona",
    highlights: [
      "Coordinated R&D and procurement for the 3D-printing supply chain and validated material, pricing, supplier and lead-time data.",
      "Analysed cost exposure and tracked changes in material costs.",
    ],
  },
  {
    title: "Logistics Operations",
    company: "Cargo Club Forwarders",
    period: "December 2016 – October 2017",
    location: "Barcelona",
    highlights: [
      "Supported freight-service sales and marketing, including monthly customer acquisition campaigns.",
    ],
  },
  {
    title: "R&D Analyst",
    company: "Smalle Technologies",
    period: "January 2016 – November 2016",
    location: "Barcelona",
    highlights: [
      "Collected and analysed research data and assessed prototype costs.",
    ],
  },
];

export const Experience = () => {
  return (
    <section id="about" className="py-24 bg-gradient-hero">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            Professional Background
          </h2>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-8">
          {roles.map((role) => (
            <Card key={role.company} className="p-6 sm:p-8 border-2 bg-card">
              <div className="flex items-start gap-4 mb-4">
                <div className="rounded-lg bg-primary w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <Briefcase className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-card-foreground mb-1">{role.title}</h3>
                  <p className="font-medium text-card-foreground">{role.company}</p>
                  <p className="text-muted-foreground">{role.period} · {role.location}</p>
                </div>
              </div>
              <ul className="space-y-2 list-disc pl-5 sm:ml-16 text-muted-foreground">
                {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </Card>
          ))}
          
          <Card className="p-8 border-2 bg-card">
            <div className="flex items-start gap-4 mb-4">
              <div className="rounded-lg bg-accent w-12 h-12 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="h-6 w-6 text-accent-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-card-foreground mb-1">
                  Education & Certifications
                </h3>
              </div>
            </div>
            
            <div className="space-y-3 text-muted-foreground ml-16">
              <div>
                <div className="font-semibold text-card-foreground">Power AI programme</div>
                <div className="text-sm">THE POWER · Started September 2025</div>
              </div>
              <div>
                <div className="font-semibold text-card-foreground">Master in Business</div>
                <div className="text-sm">ESERP Business School, Barcelona</div>
              </div>
              <div>
                <div className="font-semibold text-card-foreground">Full-stack Development</div>
                <div className="text-sm">Java OOP · JavaScript Bootcamp</div>
              </div>
              <div>
                <div className="font-semibold text-card-foreground">Mechanical Engineering</div>
                <div className="text-sm">Tecnológico de Monterrey, Mexico</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
