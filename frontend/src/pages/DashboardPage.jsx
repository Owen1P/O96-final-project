// src/pages/DashboardPage.jsx
import Navbar from "../components/layout/Navbar";
import useLogout from "../hooks/useLogout";

const DashboardPage = () => {
  const logout = useLogout();

  return (
    <>
      <Navbar onLogout={logout} />
      <main
        className="app-main"
        aria-labelledby="dashboard-heading"
      >
        <div className="app-container">
          <h1 id="dashboard-heading">O96 Dashboard</h1>
          <p className="muted">
            A quick overview of recent trends in generative AI investment and
            adoption, based on the 2025 AI Index Report.
          </p>

          {/* Topic summary card */}
          <section
            className="card"
            aria-labelledby="topic-summary-heading"
          >
            <h2 id="topic-summary-heading" className="card-title">
              Generative AI Investment and Adoption in 2024
            </h2>
            <p className="card-subtitle">
              A concise summary of how generative AI is reshaping AI spending
              and usage across organizations.
            </p>
            <p>
              Recent advances in generative AI have turned it from an
              experimental technology into a major driver of global AI
              investment and adoption. The 2025 AI Index Report from Stanford
              HAI shows that in 2024, U.S. private AI investment reached about
              109.1 billion dollars, almost twelve times China&apos;s 9.3
              billion and twenty-four times the United Kingdom&apos;s 4.5
              billion. Within that larger picture, generative AI alone attracted
              roughly 33.9 billion dollars in private investment worldwide, an
              increase of about 18.7 percent from 2023. At the same time, AI
              usage inside organizations jumped from 55 percent in 2023 to 78
              percent in 2024, as companies began deploying generative models
              for customer support, software development, content creation, and
              internal productivity tools. These trends suggest that generative
              AI is no longer just a hype cycle, but a foundational capability
              that businesses are actively building into their workflows. O96
              focuses on visualizing these shifts so that students can see how
              investment and adoption move together as generative AI systems
              become part of everyday work.
            </p>
            <p>
              <strong>Source: </strong>
              <a
                href="https://hai.stanford.edu/ai-index/2025-ai-index-report"
                target="_blank"
                rel="noreferrer"
              >
                Stanford HAI – 2025 AI Index Report
              </a>
            </p>
          </section>

          {/* Technical overview card */}
          <section
            className="card"
            aria-labelledby="technical-heading"
          >
            <h2 id="technical-heading" className="card-title">
              Technical Overview of O96
            </h2>
            <p className="card-subtitle">
              Stack, infrastructure, and how the frontend and backend work
              together.
            </p>
            <p>
              O96 is implemented as a fully decoupled single page application.
              The frontend uses React and React Router to provide a login screen
              and protected Dashboard, Summary, and Reports pages.
              Authentication is handled with JSON Web Tokens (JWT): the Node.js
              and Express backend validates credentials and issues a token,
              which the React app stores and attaches to API requests. The
              backend connects to a MongoDB database via Mongoose and exposes
              JSON endpoints that return chart data related to generative AI
              investment and adoption. Each request to the chart endpoints is
              protected by JWT middleware so only logged in users can access
              them. In production, the backend will listen on port 3000 while
              the compiled React app is served by NGINX on port 80, with NGINX
              reverse-proxying API calls to the backend on the same server.
            </p>
          </section>
        </div>
      </main>
    </>
  );
};

export default DashboardPage;
