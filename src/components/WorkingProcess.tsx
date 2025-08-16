import SectionHeading from './SectionHeading';
import WorkingProcessItem from './WorkingProcessItem';

export interface WorkingProcessProps {}

const WorkingProcess = (props: WorkingProcessProps) => {
  const processSteps = [
    { number: 1, title: "Understanding", description: "Create a new account to work hat strategy" },
    { number: 2, title: "Ideation", description: "Create a new account to work hat strategy" },
    { number: 3, title: "Develop Idea", description: "Create a new account to work hat strategy" },
    { number: 4, title: "User Testing", description: "Create a new account to work hat strategy" }
  ];

  return (
    <section className="working-process">
      <div className="container container-full">
        <div className="working-process-wrapper padding-y-120 position-relative z-index-1 overflow-hidden">
          <img src="/assets/images/gradients/working-process-gradient.png" alt="" className="bg--gradient" />
          <img src="/assets/images/shapes/element3.png" alt="" className="element one" />
          <img src="/assets/images/shapes/element2.png" alt="" className="element two top-0" />
          <SectionHeading
            title="Our working process"
            description="Every month we pick some best products for you."
            styleType="style-white"
          />
          <div className="container container-two">
            <div className="row gy-4 working-process-item-wrapper">
              {processSteps.map((step, index) => (
                <WorkingProcessItem key={index} {...step} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkingProcess;