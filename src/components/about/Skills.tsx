import { skills } from "../../data/about";
export default function Skills() {
  return (
    <section className="skills">
      <h2>
        Technologies I <strong>work with.</strong>
      </h2>
      {Object.entries(skills).map(([category, items]) => (
        <div className="skill-row" key={category}>
          <h3>{category}</h3>
          <ul>
            {items.map(([name, Icon, color]) => (
              <li key={name}>
                <Icon color={color} aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
