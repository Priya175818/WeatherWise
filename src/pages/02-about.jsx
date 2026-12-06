
function About() {
  return (
    <section className="page container narrow-page">
      <div className="page-heading">
        <p className="eyebrow">ABOUT THE PROJECT</p>
        <h1>About WeatherWise</h1>
        <p className="lead">
          Your simple and reliable weather companion for checking
          weather conditions around the world.
        </p>
      </div>

      <div className="content-card">
        <h2>Our Project</h2>
        <p>
          WeatherWise is a responsive, client-side multi-page weather
          application developed using React. It allows users to check
          current weather conditions for different cities around the
          world through a weather API.
        </p>
      </div>

      <div className="content-card">
        <h2>Technology Stack</h2>
        <ul className="tech-list">
          <li><strong>React:</strong> Builds reusable user interface components.</li>
          <li><strong>React Router:</strong> Handles navigation between pages.</li>
          <li><strong>Open-Meteo API:</strong> Provides current weather information.</li>
          <li><strong>Fetch API:</strong> Retrieves weather data asynchronously.</li>
          <li><strong>React useEffect:</strong> Manages API requests and side effects.</li>
          <li><strong>Local Storage:</strong> Saves user preferences.</li>
          <li><strong>CSS:</strong> Provides responsive styling and themes.</li>
        </ul>
      </div>

      <div className="content-card">
        <h2>Key Features</h2>
        <ul className="tech-list">
          <li>Weather information for six global cities.</li>
          <li>Temperature conversion between Celsius and Fahrenheit.</li>
          <li>Dark and Light theme options.</li>
          <li>Responsive layout for desktop and mobile devices.</li>
          <li>Simple navigation and accessible controls.</li>
        </ul>
      </div>
    </section>
  );
}

export default About;
