import { useState } from 'react'
import { Button, ButtonGroup, Card, Col, Form, Row } from 'react-bootstrap'
import books from '../data/fantasy.json'
import Comments from './Comments.jsx'

// Ordinamenti: etichetta del bottone e confronto fra due libri
const SORTS = {
  title: { label: 'Titolo', compare: (a, b) => a.title.localeCompare(b.title) },
  priceUp: { label: 'Prezzo ↑', compare: (a, b) => a.price - b.price },
  priceDown: { label: 'Prezzo ↓', compare: (a, b) => b.price - a.price },
}

// Soglie del filtro «Prezzo massimo», in euro
const MAX_PRICES = [10, 15, 20]

// Prezzo all'italiana: 12,57 €
const PRICE_FORMAT = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' })

// Books: ricerca, filtro di prezzo, ordinamento e griglia di card
function Books() {
  const [query, setQuery] = useState('')
  const [maxPrice, setMaxPrice] = useState(Infinity)
  const [sortKey, setSortKey] = useState('title')
  const [selectedBook, setSelectedBook] = useState(null)
  const visibleBooks = books
    .filter((book) => book.title.toLowerCase().includes(query.toLowerCase()) && book.price <= maxPrice)
    .toSorted(SORTS[sortKey].compare)

  return (
    <>
      <Row className="g-2 mb-3">
        <Col md={8}>
          <Form.Group controlId="search">
            <Form.Label>Cerca un libro</Form.Label>
            <Form.Control
              type="search"
              placeholder="Titolo..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group controlId="maxPrice">
            <Form.Label>Prezzo massimo</Form.Label>
            <Form.Select value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))}>
              <option value={Infinity}>Tutti</option>
              {MAX_PRICES.map((price) => (
                <option key={price} value={price}>
                  fino a {price} €
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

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

      <p className="text-secondary">{visibleBooks.length} libri trovati</p>

      <Row className="g-3">
        {/* Griglia: stretched-link rende cliccabile tutta la card, anche da tastiera */}
        <Col md={8}>
          <Row xs={1} sm={2} lg={3} className="g-3">
            {visibleBooks.map((book) => (
              <Col key={book.asin}>
                <Card className={book === selectedBook ? 'h-100 border-danger border-2' : 'h-100'}>
                  <Card.Img
                    variant="top"
                    src={book.img}
                    alt={book.title}
                    width="300"
                    height="450"
                    className="object-fit-cover"
                  />
                  <Card.Body>
                    <Card.Title className="fs-6 fw-normal">
                      <Button
                        variant="link"
                        className="stretched-link p-0 text-reset text-decoration-none text-start"
                        onClick={() => setSelectedBook(book)}
                      >
                        {book.title}
                      </Button>
                    </Card.Title>
                    <Card.Text>{PRICE_FORMAT.format(book.price)}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>

        {/* Pannello commenti: sopra la griglia sul telefono, a destra e fisso mentre si scorre da 768 px */}
        <Col as="aside" md={4} className="order-first order-md-last align-self-start sticky-md-top" style={{ top: '1rem' }}>
          {/* key: a ogni libro il pannello riparte con lo stato vuoto */}
          {selectedBook ? (
            <Comments key={selectedBook.asin} book={selectedBook} />
          ) : (
            <p className="text-secondary">Clicca un libro per vederne i commenti.</p>
          )}
        </Col>
      </Row>
    </>
  )
}

export default Books
