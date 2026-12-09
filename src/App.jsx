import ProfilePhoto from './components/ProfilePhoto'
import ProfileInfo from './components/ProfileInfo'
import SkillList from './components/SkillList'
import fotoProfil from './assets/foto.jpg'

function App() {
  const skills = ['Figma', 'VS Code', 'C++', 'Tailwind', 'ReactJS']

  return (
    <main className="page">
      <section className="card">
        <ProfilePhoto src={fotoProfil} alt="Foto Profil" />
        <ProfileInfo name="Vika Andira Cahyaningrum" role="Mahasiswa TI yang memiliki minat dalam ui/ux design" />
        <SkillList title="minat dalam" skills={skills} />
      </section>
    </main>
  )
}

export default App
