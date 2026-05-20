import treeLogo from './assets/Chrisdesign_Tree_silhouettes_3.svg'
import './App.css'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'

const barItem= {
  padding:5,
  margin:5,
  flex:1,
  backgroundColor:"blue"
}
const bar = {
  flexDirection:"row",
  display:"flex"
}

const henget = [
  {
    name: 'Marja Meikäläinen',
    role: 'Perustaja',
    description: 'Oli yrityksen perustajana vuonna 2002, kun yritys perustettiin ja on toiminut yrityksen toimitusjohtajana koko sen ajan. Päätti yrityksen nimen.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Tarja_Halonen_1c389_8827-2.jpg',
    attrib:'<a href="https://commons.wikimedia.org/wiki/File:Tarja_Halonen_1c389_8827-2.jpg">Tarja_Halonen_1c389_8827.jpg: Janwikifotoderivative work: Bff</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a>, via Wikimedia Commons'
  },
  {
    name: 'Pekka Pouta',
    role: 'Kauppias',
    description: 'Palkattiin yritykseen 2002 ja on toiminut kauppiaana siitä lähtien. Palkittiin vuosina 2013 ja 2016 ahkerimmaksi työntekijäksi.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Finnish_President_Alexander_Stubb_arrives_to_the_South_Portico_of_the_White_House_for_a_meeting_with_President_Donald_Trump_%2854732037329%29_%28cropped_2%29.jpg',
    attrib: '<a href="https://commons.wikimedia.org/wiki/File:Finnish_President_Alexander_Stubb_arrives_to_the_South_Portico_of_the_White_House_for_a_meeting_with_President_Donald_Trump_(54732037329)_(cropped_2).jpg">The White House</a>, Public domain, via Wikimedia Commons'
  },
  {
    name: 'Kari Karjalainen',
    role: 'Kirjanpitäjä',
    description: 'Toiminut Pölkyn kirjanpitäjänä vuodesta 2015 lähtien. Voittanut kirjanpidon maailmanlaajuiset kilpailut vuonna 2020.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/%D0%A1%D0%B0%D1%83%D0%BB%D0%B8_%D0%9D%D0%B8%D0%B8%D0%BD%D0%B8%D1%81%D1%82%D1%91_%2852074997569%29.jpg',
    attrib: '<a href="https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B0%D1%83%D0%BB%D0%B8_%D0%9D%D0%B8%D0%B8%D0%BD%D0%B8%D1%81%D1%82%D1%91_(52074997569).jpg">FinnishGovernment</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a>, via Wikimedia Commons'
  }
]

const tuotteet = [
  {
    image:treeLogo,
    name:'Puu',
    description:'Perus puu.'
  },
  {
    image:treeLogo,
    name:'Pilkottu puu',
    description:'Perus puu, mutta pilkottuna.'
  },
  {
    image:treeLogo,
    name:'Koivu',
    description:'Kaikkiin koivutarpeisiin.'
  },
  {
    image:treeLogo,
    name:'Kuusi',
    description:'Enemmän kuin vain numero. Kuusi on erittäin monikäyttöinen puu.'
  }
]

const Tuote = ({product}) => {
  return (
    <div style={{display:"flex",margin:10,padding:10,backgroundColor:"darkcyan"}}>
      <img src={product.image} width={100} height={100}></img>
      <div>
        <p style={{color:"black"}}>{product.name}</p>
        <p style={{color:"black"}}>{product.description}</p>
      </div>
    </div>
  )
}

const Henki = ({person}) => {
  return (
    <div style={{display:"flex",margin:10,padding:10,backgroundColor:"darkcyan"}}>
      <div>
        <img src={person.image} width={400} height={400}></img>
        <div 
    style={{ fontSize: '12px', color: 'white' }} 
    dangerouslySetInnerHTML={{ __html: person.attrib }} 
  />
      </div>
      <div style={{textAlign:"left", margin:10}}>
        <p style={{color:"black"}}>{person.name}</p>
        <p style={{color:"black"}}>{person.role}</p>
        <p style={{color:"black"}}>{person.description}</p>
      </div>
    </div>
  )
}

const Koti = () => {
  return (
    <div>
      <h2>Tervetuloa Pölkyn verkkosivuille. Suomalaisen puun lähde.</h2>
      <p>
        Haluatko ostaa aitoa ja kestävää suomalaista puuta? Vieraile Oulun liikkeessämme osoitteessa 
        Testikatu 12. Asiantunteva henkilökuntamme auttaa sinua mielellään löytämään juuri oikeat 
        materiaalit projektiisi. Tarkemmat aukioloajat ja puhelinnumerot löydät yhteystiedot-sivultamme.
      </p>
      <h3>Suomalaista työtä ja metsäosaamista</h3>
      <p>
        Kaikki myymämme puu on peräisin puhtaista suomalaisista metsistä. Se on suomalaisten korjaamaa 
        ja jalostamaa, suoraan suomalaisille kuluttajille ja yrityksille. Meille kotimaisuus ja 
        paikallisen työllisyyden tukeminen ovat erittäin tärkeitä.
      </p>
      <h3>Laatupuuta jokaiseen tarpeeseen</h3>
      <p>
        Tarjoamme ensiluokkaista laatupuuta ja monipuolisia puutuotteita. 
        Tarvitsetpa sitten tehokkaasti palavaa puuta talvilämmitykseen, raaka-ainetta paperiteollisuuteen tai 
        kestävää puutavaraa huonekalujen valmistamiseen, pystymme täyttämään vaativimmatkin 
        tarpeesi. Valikoimamme on laaja, laadukas ja suomalainen.
      </p>
      <h3>Palkittu historiamma</h3>
      <p>
        Pölkky on ylpeänä voittanut arvostetun "Suomen vaikutuksellisin yritys" -palkinnon vuonna 2009. 
        Tämä tunnustus kannustaa meitä jatkamaan korkealaatuisen ja suomalaisen puutavaran tarjoamista 
        myös tulevaisuudessa.
      </p>
    </div>
  )
}

const Tuotteet = () => {
  return (
    <div>
      <p>Suomalainen valikoimamme:</p>
      <div style={{display:"flex",flexDirection:"column"}}>
      {tuotteet.map((t)=><Tuote product={t}></Tuote>)}
      </div>
    </div>
  )
}

const Me = () => {
  return (
    <div>
      <p>Keitä me olemme?</p>
      <p>Me olemme puutavaraan erikoistunut kauppa suomalaisille suomalaisilta Suomessa. Yritys perustettiin vuonna 2002.</p>
      {henget.map((h)=><Henki person={h}></Henki>)}
    </div>
  )
}

const Yhteys = () => {
  return (
    <div style={{display:"flex",flexDirection:"column",textAlign:"left"}}>
      <p>Asiakaspalvelumme voidaan tavoittaa joko puhelimella tai sähköpostilla.</p>
      <p>asiakaspalvelu@polkky.fi</p>
      <p>0451234567</p>
      <p>Palvelemme myös paikan päällä liikkeessämme arkipäivisin klo 10-18</p>
      <p>Testikatu 12 Oulu 90570</p>
      <div style={{display:"flex",justifyContent:"flex-end",flexDirection:"column",margin:50}}>
      <h2>Yhteydenottopyyntölomake:</h2>
      <div style={bar}>
        <p style={{padding:5}}>Puhelinnumero:</p>
        <input></input>
      </div>
      <div style={bar}>
        <p style={{padding:5}}>Sähköposti:</p>
        <input></input>
      </div>
      <div style={bar}>
        <input style={{blockSize:200,inlineSize:270}}></input>
      </div>
      <div style={bar}>
        <button>Lähetä</button>
      </div>
      </div>
      
    </div>
  )
}

function App() {

  return (
    <>
      <div style={bar}>
        <img src={treeLogo} alt='Tree logo' width="100" height="100"></img>
        <h1>Pölkky</h1>
      </div>
      <BrowserRouter>
        <div style={bar}>
          <Link to="/" style={barItem}>Koti</Link>
          <Link to="/tuotteet" style={barItem}>Tuotteet</Link>
          <Link to="/me" style={barItem}>Me</Link>
          <Link to="/yhteystiedot" style={barItem}>Yhteystiedot</Link>
        </div>
        <Routes>
          <Route path='/' element={<Koti></Koti>}></Route>
          <Route path='/tuotteet' element={<Tuotteet></Tuotteet>}></Route>
          <Route path='/me' element={<Me></Me>}></Route>
          <Route path='/yhteystiedot' element={<Yhteys></Yhteys>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
