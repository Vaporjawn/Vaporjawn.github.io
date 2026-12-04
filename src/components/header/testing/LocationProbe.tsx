import { useLocation } from "react-router-dom";

/**
 * Prints the current path so a test can assert where a click navigated to.
 */
const LocationProbe = () => (
  <output data-testid="location">{useLocation().pathname}</output>
);

export default LocationProbe;
