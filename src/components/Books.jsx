import { useState } from 'react'
import { Button, ButtonGroup, Card, Col, Row } from 'react-bootstrap'
import books from '../data/fantasy.json'

// Ordinamenti: etichetta del bottone e confronto fra due libri
const SORTS = {
  title: { label: 'Titolo', compare: (a, b) => a.title.localeCompare(b.title) },
  priceUp: { label: 'Prezzo ↑', compare: (a, b) => a.price - b.price },
  priceDown: { label: 'Prezzo ↓', compare: (a, b) => b.price - a.price },
}

// Prezzo all'italiana: 12,57 €
const PRICE_FORMAT = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' })

// Books: bottoni di ordinamento e griglia di card
function Books() {
  const [sortKey, setSortKey] = useState('title')
  const sortedBooks = books.toSorted(SORTS[sortKey].compare)

  return (
    <>
      <ButtonGroup className="mb-3">
        {Object.entries(SORTS).map(([key, sort]) => (
          <Button
            key={key}
            variant={key === sortKey ? 'dark' : 'outline-dark'}
            onClick={() => setSortKey(key)}
          >
            {sort.label}
          </Button>
        ))}
      </ButtonGroup>

      <Row xs={1} sm={2} md={3} lg={4} className="g-3">
        {sortedBooks.map((book) => (
          <Col key={book.asin}>
            <Card className="h-100">
              <Card.Img
                variant="top"
                src={book.img}
                alt={book.title}
                width="300"
                height="450"
                className="object-fit-cover"
              />
              <Card.Body>
                <Card.Title className="fs-6 fw-normal">{book.title}</Card.Title>
                <Card.Text>{PRICE_FORMAT.format(book.price)}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  )
}

export default Books
