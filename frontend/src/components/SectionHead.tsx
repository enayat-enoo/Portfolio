interface Props {
  tag: string;
  aside: string;
  title: string;
}

/** Section opener: a mono index rail over the section title. */
export default function SectionHead({ tag, aside, title }: Props) {
  return (
    <div className="sec-head">
      <div className="sec-rail label">
        <span>{tag}</span>
        <span className="sec-aside">{aside}</span>
      </div>
      <h2 className="h-lg">{title}</h2>
    </div>
  );
}
