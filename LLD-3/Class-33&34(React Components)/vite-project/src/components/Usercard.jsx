//rfc and rfce
// Task Overview:
// Create a User Card component that:
//     Accepts a user details object (name, email, age, location, picture) as prop.
//     Displays user details in a card format.
//     Conditionally renders "Adult" or "Minor" based on age.
//     Adds a button to toggle email visibility.

import { useState } from "react";
import { User } from "./user";

function Usercard() {
  const [showEmail, setshowEmail] = useState(false);

  return (
    <div
      style={{
        border: "1px solid",
        padding: "20px",
        borderRadius: "8px",
        textAlign: "center",
        background: "lightblue",
      }}
    >
      <img style={{ borderRadius: "50%" }} src={User.picture.large} />
      <h2>
        {User.name.first},{User.name.last}
      </h2>
      {showEmail && <h2>Email:{User.email}</h2>}
      <p>
        Address:{User.location.city} {User.location.country}
      </p>
      <p>
        Age:{User.dob.age} ({User.dob.age >= 18 ? "Adult" : "Minor"})
      </p>
      <button onClick={() => setshowEmail(!showEmail)}>
        {showEmail ? "hide email" : "show Email"}
      </button>
    </div>
  );
}

export default Usercard;
