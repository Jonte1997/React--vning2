type ProfileCardProps = {
  name: string;
  profession: string;
  city: string;
};

function ProfileCard({ name, profession, city }: ProfileCardProps) {
  return (
    <div>
      <h2>Profilkort</h2>

      <p>Namn: {name}</p>
      <p>Yrke: {profession}</p>
      <p>Stad: {city}</p>
    </div>
  );
}

export default ProfileCard;