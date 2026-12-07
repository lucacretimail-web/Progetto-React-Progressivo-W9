import { useEffect, useState } from 'react'
import { Alert, Badge, Button, Form, ListGroup } from 'react-bootstrap'
import { API_URL, TOKEN } from '../api.js'

// Intestazione comune a tutte le chiamate
const HEADERS = { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' }

// Comments: pannello con i commenti di un libro, da leggere, aggiungere ed eliminare
function Comments({ book }) {
  const [comments, setComments] = useState([])
  const [comment, setComment] = useState('')
  const [rate, setRate] = useState('5')
  const [hasError, setHasError] = useState(false)

  // Lettura dei commenti all'apertura
  useEffect(() => {
    fetch(API_URL + book.asin, { headers: HEADERS })
      .then((response) => (response.ok ? response.json() : Promise.reject(response)))
      .then(setComments)
      .catch(() => setHasError(true))
  }, [book.asin])

  // Nuovo commento: lo aggiunge in lista e svuota il form
  const handleSubmit = (event) => {
    event.preventDefault()
    fetch(API_URL, {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({ comment, rate: Number(rate), elementId: book.asin }),
    })
      .then((response) => (response.ok ? response.json() : Promise.reject(response)))
      .then((saved) => {
        setComments([...comments, saved])
        setComment('')
        setRate('5')
      })
      .catch(() => setHasError(true))
  }

  // Eliminazione: lo toglie dalla lista
  const handleDelete = (id) => {
    fetch(API_URL + id, { method: 'DELETE', headers: HEADERS })
      .then((response) => (response.ok ? response : Promise.reject(response)))
      .then(() => setComments(comments.filter((c) => c._id !== id)))
      .catch(() => setHasError(true))
  }

  return (
    <>
      <h2 className="fs-5">{book.title}</h2>

      <Form onSubmit={handleSubmit} className="mb-3">
        <Form.Group controlId="comment" className="mb-2">
          <Form.Label>Il tuo commento</Form.Label>
          <Form.Control as="textarea" rows={2} required value={comment} onChange={(event) => setComment(event.target.value)} />
        </Form.Group>
        <Form.Group controlId="rate" className="mb-3">
          <Form.Label>Voto</Form.Label>
          <Form.Select value={rate} onChange={(event) => setRate(event.target.value)}>
            {['1', '2', '3', '4', '5'].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </Form.Select>
        </Form.Group>
        <Button type="submit" variant="dark">
          Aggiungi commento
        </Button>
      </Form>

      {hasError && <Alert variant="danger">Qualcosa è andato storto con i commenti. Riprova.</Alert>}

      <ListGroup>
        {comments.length === 0 && <ListGroup.Item>Nessun commento</ListGroup.Item>}
        {comments.map((c) => (
          <ListGroup.Item key={c._id} className="d-flex justify-content-between align-items-center gap-2">
            <span>
              <Badge bg="warning" text="dark" className="me-2">
                ★ {c.rate}
              </Badge>
              {c.comment}
            </span>
            <Button variant="outline-danger" size="sm" onClick={() => handleDelete(c._id)}>
              Elimina
            </Button>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </>
  )
}

export default Comments
