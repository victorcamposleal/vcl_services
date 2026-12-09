import { Card } from "@/components/ui/card";
import { Database, ShoppingCart, Workflow, LineChart, Boxes, Code } from "lucide-react";

const services = [
  {
    icon: ShoppingCart,
    title: "eCommerce Implementation",
    description: "Led a B2B SAP Commerce Cloud rollout across 11 European countries, coordinating requirements, integrations and deployments for more than 40 manufacturing plants.",
  },
  {
    icon: Database,
    title: "SAP S/4HANA Integration",
    description: "End-to-end SAP integration projects connecting CRM, ERP, and Commerce platforms. Expert in SAP CPI and seamless data synchronization.",
  },
  {
    icon: Workflow,
    title: "Business Process Automation",
    description: "At Sibelco, I helped automate 46% of email-based purchase orders by connecting Salesforce, SAP S/4HANA and Azure services.",
  },
  {
    icon: LineChart,
    title: "Digital Transformation Strategy",
    description: "Strategic planning and execution for enterprise digital initiatives. From requirements gathering to UAT and deployment across international teams.",
  },
  {
    icon: Boxes,
    title: "Salesforce Integration",
    description: "Connect Salesforce with SAP ecosystems for unified customer data management. Seamless CRM-ERP synchronization and process alignment.",
  },
  {
    icon: Code,
    title: "ERP Business Analysis and UAT",
    description: "At Destinus, I took ownership of a procurement tracker connecting Jira with Microsoft Dynamics 365 Finance & Operations after go-live. I coordinate engineering and procurement teams and lead user acceptance testing, defect triage and adoption reporting. I bring the same approach to requirements, process design and testing on other ERP platforms.",
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-gradient-hero">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            Services and project results
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Business analysis for ERP, CRM and commerce projects
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-medium transition-all duration-300 border-2 bg-card"
            >
              <div className="rounded-lg bg-accent w-12 h-12 flex items-center justify-center mb-4">
                <service.icon className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-card-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
