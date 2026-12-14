import { projectConfig as c, subtitle } from "../data/projectConfig";
import { Title, Go } from "../components/common/UI";
export default function About() {
  return (
    <>
      <Title name="About the Researcher">{subtitle}</Title>
      <article>
        <small>Independent pre-university research</small>
        <h2>{c.researcher}</h2>
        <p>
          I am an aspiring chemical engineering student interested in the
          intersection of process engineering, sustainability, industrial
          economics, and accessible technological innovation.
        </p>
        <p>
          Through Cotton Nexus and Nexus Economics, I explore how scientific
          principles can be translated into practical industrial decisions
          within the context of Myanmar's textile sector.
        </p>
        <p>
          These independent exploratory projects represent my developing
          research interests rather than claims of professional engineering
          expertise or validated industrial solutions.
        </p>
        <h3>Research interests</h3>
        <p>
          Chemical engineering · Industrial sustainability · Engineering
          economics · Applied mathematics · Process optimization · Technology
          entrepreneurship
        </p>
        <h3>Chemical Engineering and Management</h3>
        <p>
          Process balances inform operating budgets, quality decisions and
          investment planning. TEPE Chemical Engineering and Management (CheM)
          at Thammasat School of Engineering is an academic interest only. No
          affiliation, supervision, endorsement or partnership is implied.
        </p>
        <h3>Development disclosure</h3>
        <p>
          The researcher supplied the project concept, questions, model
          specifications and illustrative assumptions. AI assisted with software
          implementation, layout, writing and testing. Documentary photographs
          are credited to their original creators. Industrial validation remains
          open.
        </p>
        <Go to="/evidence">Review research evidence</Go>
      </article>
    </>
  );
}
