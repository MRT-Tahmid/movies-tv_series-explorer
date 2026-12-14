// About page: project, developer and academic information
function AboutPage() {
  return (
    <main>
      <div className="container about">
          <header className="about-header">
            <h2 id="about-title">About This Project</h2>
            <p className="section-sub">Project details, developer information and academic context.</p>
          </header>

          {/* A. Project information */}
          <section className="about-block" aria-labelledby="about-project-title">
            <h3 id="about-project-title" className="about-heading">Project Information</h3>
            <div className="about-panel">
              <p className="about-name">Movies &amp; TV Shows Explorer</p>
              <p className="about-text">An interactive, frontend-only React application for discovering movies and TV shows. Search both catalogs, read details, browse TV episodes by season, and keep movies and shows together in one watchlist that survives a page refresh.</p>
            </div>

            <div className="about-grid">
              <article className="about-panel">
                <h4>Objectives</h4>
                <ul className="about-list">
                  <li>Fetch and display live data from public REST APIs using <code>fetch()</code> and <code>async/await</code>.</li>
                  <li>Build a responsive, accessible interface with React, CSS and JavaScript.</li>
                  <li>Handle loading, error and empty states gracefully.</li>
                  <li>Persist user data in the browser with Local Storage.</li>
                </ul>
              </article>
              <article className="about-panel">
                <h4>Main Features</h4>
                <ul className="about-list">
                  <li>Search movies and TV shows by title.</li>
                  <li>Genre filtering and sorting by rating.</li>
                  <li>Detail windows with episodes by season for TV shows.</li>
                  <li>Combined My Watchlist stored in Local Storage.</li>
                  <li>Responsive layout with a dark theme.</li>
                </ul>
              </article>
              <article className="about-panel">
                <h4>Technologies Used</h4>
                <ul className="chips" aria-label="Technologies">
                  <li>HTML5</li>
                  <li>CSS3</li>
                  <li>JavaScript (ES6+)</li>
                  <li>React</li>
                  <li>React Router</li>
                  <li>Vite</li>
                  <li>Fetch API</li>
                  <li>Local Storage</li>
                </ul>
              </article>
              <article className="about-panel">
                <h4>APIs Used</h4>
                <ul className="about-list">
                  <li><a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer">TMDB API</a> for movies.</li>
                  <li><a href="https://www.tvmaze.com" target="_blank" rel="noopener noreferrer">TVmaze API</a> for TV shows.</li>
                </ul>
              </article>
            </div>
          </section>

          {/* B + C. Developer information card */}
          <section className="about-block" aria-labelledby="about-dev-title">
            <h3 id="about-dev-title" className="about-heading">Developer Information</h3>
            <article className="dev-card">
              <div className="dev-avatar" aria-hidden="true">MRT</div>
              <div className="dev-main">
                <h4 className="dev-name">Mohammad Muhaiminur Rahman</h4>
                <p className="dev-role">Student Developer &middot; Computer Science and Engineering</p>
                <p className="dev-inst">International Islamic University Chittagong (IIUC)</p>

                <dl className="dev-facts">
                  <div><dt>GitHub Username</dt><dd>MRT-Tahmid</dd></div>
                  <div><dt>Department</dt><dd>Computer Science and Engineering</dd></div>
                  <div><dt>Course</dt><dd>CSE-2340 &mdash; Software Development I</dd></div>
                  <div><dt>Project Type</dt><dd>Individual Academic Mini Project</dd></div>
                  <div><dt>Project</dt><dd>MP3&ndash;MP4</dd></div>
                </dl>

                <div className="dev-actions">
                  <a className="btn btn-primary btn-small" href="https://github.com/MRT-Tahmid" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">GitHub Profile</a>
                  <a className="btn btn-ghost btn-small" href="https://github.com/MRT-Tahmid/movies-tv_series-explorer" target="_blank" rel="noopener noreferrer" aria-label="Project repository">Project Repository</a>
                  <a className="btn btn-ghost btn-small" href="https://movies-tvseries-explorer.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Live website">Live Project</a>
                </div>

                <ul className="dev-links" aria-label="Developer links">
                  <li><span>GitHub Profile</span> <a href="https://github.com/MRT-Tahmid" target="_blank" rel="noopener noreferrer">https://github.com/MRT-Tahmid</a></li>
                  <li><span>Project Repository</span> <a href="https://github.com/MRT-Tahmid/movies-tv_series-explorer" target="_blank" rel="noopener noreferrer">https://github.com/MRT-Tahmid/movies-tv_series-explorer</a></li>
                  <li><span>Live Website</span> <a href="https://movies-tvseries-explorer.vercel.app/" target="_blank" rel="noopener noreferrer">https://movies-tvseries-explorer.vercel.app/</a></li>
                  <li><span>Email</span> <a href="mailto:muhaiminur.rahman2005@gmail.com">muhaiminur.rahman2005@gmail.com</a></li>
                </ul>
              </div>
            </article>
          </section>

          {/* 3. Academic project information */}
          <section className="about-block" aria-labelledby="about-academic-title">
            <h3 id="about-academic-title" className="about-heading">Academic Project Information</h3>
            <dl className="academic">
              <div><dt>Academic Institution</dt><dd>International Islamic University Chittagong</dd></div>
              <div><dt>Department</dt><dd>Computer Science and Engineering</dd></div>
              <div><dt>Course</dt><dd>CSE-2340 &mdash; Software Development I</dd></div>
              <div><dt>Assessment</dt><dd>Mini Project 5&ndash;6 (MP5&ndash;MP6)</dd></div>
              <div><dt>Project Category</dt><dd>Interactive API-Driven Web Application</dd></div>
              <div><dt>Submission Type</dt><dd>Individual Project</dd></div>
            </dl>
          </section>
        </div>
    </main>
  )
}

export default AboutPage