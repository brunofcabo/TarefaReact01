import Header from './components/Header';
import Feed from './components/Feed'
import CardSobreMim from './components/CardSobreMim';
export default function App() {
  return (
    <>
    <Header/>
    <main className='container'>
      <CardSobreMim/>
      <Feed/>
    </main>
    </>
  )
}
