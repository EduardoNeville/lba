import KobuHero from '../components/kobu/KobuHero'
import KobuIntro from '../components/kobu/KobuIntro'
import KobuServices from '../components/kobu/KobuServices'
import KobuTeam from '../components/kobu/KobuTeam'
import KobuSituations from '../components/kobu/KobuSituations'
import KobuResidences from '../components/kobu/KobuResidences'
import KobuLocation from '../components/kobu/KobuLocation'
import KobuEnquiry from '../components/kobu/KobuEnquiry'
import '../styles/kobu-tokens.css'
import '../styles/kobu-home.css'

export function HomePage() {
  return (
    <div className="kobu-page kh-home">
      <KobuHero />
      <KobuIntro />
      <KobuServices />
      <KobuTeam />
      <KobuSituations />
      <KobuResidences />
      <KobuLocation />
      <KobuEnquiry />
    </div>
  )
}

export default HomePage
