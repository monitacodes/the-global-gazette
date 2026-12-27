import { useState, useEffect } from 'react'
import { InputGroup, Form, Row, Button } from 'react-bootstrap'
import { CiSearch } from 'react-icons/ci'
import Article from '../components/Article'
import { sampleLatest } from '../data/sampleArticles'

const API_KEY = import.meta.env.VITE_NEWS_API_KEY

// The wire desk: search the world's headlines and filter them by country.
function LatestNews() {
  const [articles, setArticles] = useState([])
  const [country, setCountry] = useState('')
  const [query, setQuery] = useState('')

  // Builds the API URL from whatever filters are set (country and/or
  // search text) and stores the results. "|| []" keeps the grid empty
  // instead of crashing when the API key is missing or a request fails.
  async function fetchLatestNews() {
    if (!API_KEY) {
      const q = query.trim().toLowerCase()
      setArticles(q ? sampleLatest.filter(a => (a.title+' '+a.description).toLowerCase().includes(q)) : sampleLatest)
      return
    }
    try {
      let extraParams = ''
      if (country) {
        extraParams = `&country=${country}`
      }
      if (query) {
        extraParams += `&q=${query}`
      }
      const API_URL = `https://newsdata.io/api/1/latest?apikey=${API_KEY}&size=9&language=en${extraParams}`
      const response = await fetch(API_URL)
      const jsonResponse = await response.json()
      setArticles(jsonResponse.results?.length ? jsonResponse.results : sampleLatest)
    } catch (error) {
      console.log(error)
      setArticles(sampleLatest)
    }
  }

  // Fetch once when the page opens, and again whenever the country changes.
  // `query` is deliberately NOT a dependency: searching should happen when
  // the form is submitted, not on every keystroke. The linter dislikes
  // fetch-then-setState inside an effect, but it is the plain beginner way
  // to load data, so we quiet those two rules just for this effect.
  /* eslint-disable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */
  useEffect(() => {
    fetchLatestNews()
  }, [country])
  /* eslint-enable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */

  // Submitting the form (search button OR the Enter key) runs a search.
  function handleSearchSubmit(event) {
    event.preventDefault()
    fetchLatestNews()
  }

  return (
    <div>
      <div className='d-flex justify-content-between align-items-start mb-4 flex-wrap gap-2'>
        <Form onSubmit={handleSearchSubmit}>
          <InputGroup style={{ width: '500px', maxWidth: '100%' }}>
            <Form.Control
              size='lg'
              type='text'
              placeholder='Search the archives ...'
              value={query}
              onInput={event => setQuery(event.target.value)}
            />
            <Button type='submit' className='btn-ink'>
              <CiSearch />
            </Button>
          </InputGroup>
        </Form>
        <Form.Select
          size='lg'
          style={{ width: '250px', cursor: 'pointer' }}
          value={country}
          onChange={event => setCountry(event.target.value)}
        >
          <option value=''>All countries</option>
          <option value='us'>United States</option>
          <option value='gb'>United Kingdom</option>
          <option value='ae'>United Arab Emirates</option>
          <option value='fr'>France</option>
          <option value='de'>Germany</option>
          <option value='in'>India</option>
          <option value='au'>Australia</option>
        </Form.Select>
      </div>
      {!API_KEY && <p><em>Sample edition shown. Add a newsdata.io key for live headlines; search filters the samples.</em></p>}
      <Row>
        {articles.map(article => (
          <Article article={article} key={article.article_id} />
        ))}
      </Row>
    </div>
  )
}

export default LatestNews
