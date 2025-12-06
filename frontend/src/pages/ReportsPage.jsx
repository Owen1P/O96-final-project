import Navbar from "../components/layout/Navbar";
import useLogout from "../hooks/useLogout";
import ReportsChart from "../components/charts/ReportsChart";

const ReportsPage = () => {
  const logout = useLogout();

  return (
    <>
      <Navbar onLogout={logout} />
      <main
        className="app-main"
        aria-labelledby="reports-heading"
      >
        <div className="app-container">
          <h1 id="reports-heading">Reports</h1>
          <p className="muted">
            Tracking how many organizations report using AI, with generative AI
            as a major driver of adoption.
          </p>

          <section className="card" aria-label="Reports chart and explanation">
            <h2 className="card-title">Organizations Using AI (2023–2024)</h2>
            <p className="card-subtitle">
              The share of organizations that report using AI technologies,
              including generative AI tools, between 2023 and 2024.
            </p>

            <ReportsChart />

            <p style={{ marginTop: "1rem" }}>
              This chart shows how the percentage of organizations using AI
              jumped from about 55 percent in 2023 to 78 percent in 2024,
              according to the 2025 AI Index from Stanford HAI. The increase
              reflects how quickly AI, especially generative AI tools, is moving
              from pilot experiments into everyday workflows. For a project like
              O96, these numbers motivate the need for dashboards that help
              students and developers reason about how investments and adoption
              interact with real-world applications.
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
        </div>
      </main>
    </>
  );
};

export default ReportsPage;
