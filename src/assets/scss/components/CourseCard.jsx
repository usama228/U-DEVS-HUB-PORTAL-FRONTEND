import Button from "./Button";

const CourseCard = ({ title, description, actionLabel = "Ask price on WhatsApp", onAction }) => (
  <article className="ud-card ud-course-card">
    <h3 className="ud-course-card__title">{title}</h3>
    <p className="ud-course-card__description">{description}</p>
    <div className="ud-course-card__actions">
      <Button variant="whatsapp" onClick={onAction}>{actionLabel}</Button>
    </div>
  </article>
);

export default CourseCard;
