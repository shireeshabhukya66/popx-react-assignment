import MobileContainer from "../components/MobileContainer";
import "../styles/profile.css";

function Profile() {
  return (
    <MobileContainer>
      <div className="profile-page">
        <div className="profile-header">Account Settings</div>

        <div className="profile-info">
          <img src="https://i.pravatar.cc/100" alt="profile" />

          <div>
            <h3>Marry Doe</h3>
            <p>MarryDoe@gmail.com</p>
          </div>
        </div>

        <p className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam.
        </p>
      </div>
    </MobileContainer>
  );
}

export default Profile;
