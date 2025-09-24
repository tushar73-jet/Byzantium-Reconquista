import { Link } from "react-router-dom";
import './Justinian.css';

export default function Justinian() {
  return (
    <main className="justinian-container">
      <img src='/Justinian.png' alt='Justinian I' className="justinian-img" />
      <h1>Justinian I (527–565)</h1>
      <p>
        Emperor Justinian I sought to restore the Roman Empire through ambitious military campaigns, legal reforms, and monumental building projects. Explore the key wars and generals of his reign:
      </p>
      <h2>Major Wars</h2>
      <ul>
        <li>
          <Link to="/justinian/vandalic-war"><strong>Vandalic War (533–534)</strong></Link>
        </li>
        <li>
          <Link to="/justinian/gothic-war"><strong>Gothic War (535–554)</strong></Link>
        </li>
        <li>
          <Link to="/justinian/persian-war"><strong>Persian Wars</strong></Link>
        </li>
        <li>
          <Link to="/justinian/avar-war"><strong>Avar Wars</strong></Link>
        </li>
      </ul>
      <h2>Key Generals</h2>
      <ul>
        <li>
          <Link to="/justinian/belisarius"><strong>Belisarius</strong></Link>
        </li>
        <li>
          <Link to="/justinian/narses"><strong>Narses</strong></Link>
        </li>
      </ul>
    </main>
  );
}