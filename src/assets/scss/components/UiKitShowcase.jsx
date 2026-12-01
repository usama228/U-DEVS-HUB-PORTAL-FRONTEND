import "./../../css/components.css";

import {
  Button,
  StatusChip,
  FormField,
  UploadBox,
  StatCard,
  CourseCard,
  AttendanceControl,
  GradientPanel,
  PosterPlaceholder,
} from "./index";
const UiKitShowcase = () => (
  <main className="ud-page">
    <div className="ud-showcase-grid">
      <section>
        <h3 className="ud-section-title">Buttons</h3>
        <div className="ud-showcase-row">
          <Button variant="primary">Enroll now</Button>
          <Button variant="secondary">Save</Button>
          <Button variant="outline">Cancel</Button>
          <Button variant="whatsapp">Ask price on WhatsApp</Button>
        </div>

        <h3 className="ud-section-title ud-showcase-heading">Status chips</h3>
        <div className="ud-showcase-row ud-showcase-row--chips">
          <StatusChip status="approved" />
          <StatusChip status="pending" />
          <StatusChip status="interview" />
          <StatusChip status="absent" />
        </div>

        <h3 className="ud-section-title ud-showcase-heading">Inputs</h3>
        <div className="ud-showcase-fields">
          <FormField
            label="Email"
            type="email"
            placeholder="student@udevs.company"
          />
          <FormField
            label="LinkedIn profile link"
            placeholder="linkedin.com/in/yourname"
          />
        </div>
        <div className="ud-showcase-uploads">
          <UploadBox label="Upload photo" accept="image/*" />
          <UploadBox label="CNIC front" accept="image/*" />
          <UploadBox label="CNIC back" accept="image/*" />
        </div>
      </section>

      <section>
        <h3 className="ud-section-title">Cards and stats</h3>
        <div className="ud-showcase-stats">
          <StatCard value="128" label="Students" />
          <StatCard value="14" label="Pending" />
        </div>
        <div className="ud-showcase-course">
          <CourseCard
            title="Graphics Designer"
            description="Photoshop and Illustrator. 3 months · Physical + Online"
          />
        </div>

        <h3 className="ud-section-title ud-showcase-heading">
          Attendance control
        </h3>
        <AttendanceControl />

        <h3 className="ud-section-title ud-showcase-heading">
          Graphic language
        </h3>
        <div className="ud-showcase-graphics">
          <GradientPanel />
          <PosterPlaceholder />
        </div>
      </section>
    </div>
  </main>
);

export default UiKitShowcase;
