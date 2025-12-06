import Navbar from "../components/layout/Navbar";
import useLogout from "../hooks/useLogout";
import SummaryChart from "../components/charts/SummaryChart";

const SummaryPage = () => {
  const logout = useLogout();

  return (
    <>
      <Navbar onLogout={logout} />
      <main
        className="app-main"
        aria-labelledby="summary-heading"
      >
        <div className="app-container">
          <h1 id="summary-heading">Summary</h1>
          <p className="muted">
            Visualizing how AI investment is distributed across countries,
            focusing on 2024 private AI funding figures.
          </p>

          <section className="card" aria-label="Summary chart and explanation">
            <h2 className="card-title">
              Private AI Investment by Country (2024)
            </h2>
            <p className="card-subtitle">
              Comparing 2024 private AI investment in the United States, China,
              and the United Kingdom, in billions of U.S. dollars.
            </p>

            <SummaryChart />

            <p style={{ marginTop: "1rem" }}>
              This chart compares 2024 private AI investment in the United
              States, China, and the United Kingdom, based on figures reported
              in the 2025 AI Index from Stanford HAI. The values are expressed
              in billions of U.S. dollars and highlight how AI investment is
              heavily concentrated in the U.S., with much smaller but still
              meaningful amounts in China and the U.K. These differences help
              explain why many of the most visible generative AI products and
              research labs are headquartered in high-investment regions.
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

export default SummaryPage;
