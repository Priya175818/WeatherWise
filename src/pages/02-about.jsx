
function About() {
  return (
    <section className="page container narrow-page">

      <p className="eyebrow">ABOUT THE PROJECT</p>

      <h1>About WeatherWise</h1>

      <p className="lead">
        WeatherWise is a responsive, client-side multi-page
        weather application. It allows users to check current
        weather conditions for different cities around the world.
      </p>

      <div className="content-card">
        <h2>Technology Stack</h2>

        <ul className="tech-list">
          <li>
            <strong>React:</strong> Used to build reusable
            user interface components.
          </li>

          <li>
            <strong>React Router:</strong> Provides navigation
            between Home, About, and Contact pages.
          </li>

          <li>
            <strong>Open-Meteo API:</strong> Provides live
            weather information.
          </li>

          <li>
            <strong>Fetch API:</strong> Retrieves weather
            data asynchronously.
          </li>

          <li>
            <strong>useEffect:</strong> Handles API requests
            and synchronizes application data.
          </li>

          <li>
            <strong>Local Storage:</strong> Saves the user's
            preferred temperature unit.
          </li>

          <li>
            <strong>CSS:</strong> Creates a responsive design
            for different screen sizes.
          </li>
        </ul>
      </div>

      <div className="content-card">
        <h2>How It Works</h2>

        <p>
          The application initially displays weather information
          for Kathmandu. Users can select another city from the
          dropdown menu. The application automatically fetches
          updated weather information from the Open-Meteo API.
          Users can also switch between Celsius and Fahrenheit.
          Their selected temperature preference is stored in
          Local Storage.
        </p>
      </div>

    </section>
  );
}

export default About;
