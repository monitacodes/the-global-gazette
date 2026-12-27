import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import Article from '../components/Article'
import { sampleByCategory } from '../data/sampleArticles'

const API_KEY = import.meta.env.VITE_NEWS_API_KEY

// Today's date printed the way a broadsheet would: "FRIDAY, JULY 4, 2026".
function formatDateline() {
  return new Date()
    .toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    .toUpperCase()
}

// A front-page section: a red uppercase header over a horizontal
// shelf of article cards you can scroll sideways through.
function Section({ title, articles }) {
  return (
    <>
      <h5 className='section-header'>{title}</h5>
      <div className='article-shelf'>
        {articles.map(article => (
          <div key={article.article_id} className='me-2'>
            <Article article={article} />
          </div>
        ))}
      </div>
    </>
  )
}

// The paper's front page: masthead on top, then one section per category.
function FrontPage() {
  const [technologyArticles, setTechnologyArticles] = useState([])
  const [sportsArticles, setSportsArticles] = useState([])
  const [businessArticles, setBusinessArticles] = useState([])

  // Fetches up to 9 English articles for one category and hands them to
  // that section's state setter. "|| []" keeps the page calm (just empty
  // shelves) when the API key is missing or the request fails.
  async function fetchSectionArticles(category, stateHandler) {
    if (!API_KEY) { stateHandler(sampleByCategory[category] || []); return }
    try {
      const API_URL = `https://newsdata.io/api/1/latest?apikey=${API_KEY}&size=9&language=en&category=${category}`
      const response = await fetch(API_URL)
      const jsonResponse = await response.json()
      stateHandler(jsonResponse.results?.length ? jsonResponse.results : sampleByCategory[category] || [])
    } catch (error) {
      console.log(error)
      stateHandler(sampleByCategory[category] || [])
    }
  }

  // One fetch per section, fired once when the front page loads.
  useEffect(() => {
    fetchSectionArticles('technology', setTechnologyArticles)
    fetchSectionArticles('sports', setSportsArticles)
    fetchSectionArticles('business', setBusinessArticles)
  }, [])

  return (
    <>
      <header className='text-center'>
        <div className='dateline'>
          <span>Late Edition</span>
          <span>{formatDateline()}</span>
          <span>Price Three Cents</span>
        </div>
        <h1 className='masthead-title blackletter'>The Global Gazette</h1>
        <p className='masthead-motto'>All the world&apos;s news, plainly told.</p>
        <Link to='/latest-news' className='btn btn-lg btn-ink mb-2'>
          Read the latest news
        </Link>
        <hr className='masthead-rule' />
        {!API_KEY && <p className='text-center'><em>Sample edition shown. Add a newsdata.io key for live headlines.</em></p>}
      </header>
      <div>
        <Section title='Technology' articles={technologyArticles} />
        <Section title='Sports' articles={sportsArticles} />
        <Section title='Business' articles={businessArticles} />
      </div>
    </>
  )
}

export default FrontPage
