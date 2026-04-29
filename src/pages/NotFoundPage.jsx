import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className='section'>
      <div className='container'>
        <h2>Page not found</h2>
        <p className='lead'>This route does not exist.</p>
        <Link className='btn primary' to='/'>
          Back to Home
        </Link>
      </div>
    </section>
  )
}