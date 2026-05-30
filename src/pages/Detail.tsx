
import { Link, useOutletContext } from 'react-router-dom'
import type { Note } from '../types';
import { Badge, Button, Col, Container, Row, Stack } from 'react-bootstrap';
import ReactMarkdown from "react-markdown"

type Props={
  deleteNote:(id:string)=>void;

}
const Detail = ({deleteNote}:Props) => {
 const note:Note= useOutletContext();
 console.log("MARKDOWN:", note.markdown);

  return (
    <Container className='mx-auto py-5'>
      <Row>
        <Col>
        <h1>{note.title}</h1>
        <Stack direction='horizontal' gap={2}>
          {note.tags.map((tag)=>(
            <Badge key={tag.value}>
              {tag.label}
            </Badge>

          ))}
        </Stack>
        </Col>
        <Col>
        
        <Stack direction='horizontal' gap={2} className='justify-content-end'>
          <Link to="/">
           <Button variant='secondary'>
            Geri
           </Button>
          </Link>
          <Link to="edit">
           <Button >
            Düzenle
           </Button>
          </Link>
          <Link to="/">
           <Button onClick={()=>deleteNote(note.id)} variant='danger'>
            Sil
           </Button>
          </Link>
        </Stack>
        </Col>
      </Row>

      <div className="mt-5 markdown">
       < ReactMarkdown >
        {note.markdown}
        </ReactMarkdown>
      </div>
    </Container>
  )
}

export default Detail
