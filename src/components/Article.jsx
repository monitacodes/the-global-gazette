import { Card, Col, Badge } from 'react-bootstrap'
import articleFallbackImage from '../assets/article-fallback.svg'

// Cuts a long text down to `maxLength` characters and adds "..." —
// keeps every card the same height, like columns set in a real paper.
function shortenText(text, maxLength) {
  if (text && text.length > maxLength) {
    return `${text.slice(0, maxLength)}...`
  }
  return text
}

// One news story rendered as a newspaper clipping: photo on top,
// headline, summary, a Read-more link, category tags, and the
// publisher's name in the footer.
function Article({ article }) {
  return (
    <Col className='my-1'>
      <Card style={{ width: '18rem' }} className='m-auto'>
        <Card.Img
          variant='top'
          src={article.image_url || articleFallbackImage}
          style={{ height: '200px' }}
        />
        <Card.Body>
          <Card.Title style={{ minHeight: '72px' }}>
            {shortenText(article.title, 70)}
          </Card.Title>
          <Card.Text style={{ minHeight: '120px' }}>
            {shortenText(article.description, 160) ||
              `No description exists. To read this article, click 'Read more'`}
          </Card.Text>
          <a
            className='btn btn-ink'
            href={article.link}
            target='_blank'
            rel='noreferrer'
          >
            Read more
          </a>
          <div className='mt-2'>
            {(article.category || []).map((category, index) => (
              <Badge pill className='press-tag' key={index}>
                {category.toUpperCase()}
              </Badge>
            ))}
          </div>
        </Card.Body>
        <Card.Footer className='text-muted'>{article.source_name}</Card.Footer>
      </Card>
    </Col>
  )
}

export default Article
