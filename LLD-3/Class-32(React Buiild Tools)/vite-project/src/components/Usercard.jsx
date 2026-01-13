function Usercard({name, email,designation}) {
      return (
        <div className="user-card">
          <h3 className="user-name">{name}</h3>
          <p className="user-email">{email}</p>
          <span className="user-role">{designation}</span>
        </div>
      );
    }

    // function Usercard() {
    //   return (
    //     <div className="user-card">
    //       <h3 className="user-name">Shilpa</h3>
    //       <p className="user-email">shilpavallapureddy@gmail.com</p>
    //       <span className="user-role">SDE-2</span>
    //     </div>
    //   );
    // }
export default Usercard