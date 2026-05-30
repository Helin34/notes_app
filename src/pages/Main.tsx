import React, { useState } from 'react'
import type { Note, Tag } from '../types';
import { Button, Col, Container, Form, Row, Stack } from 'react-bootstrap';
import {  Link } from 'react-router-dom';
import ReactSelect from "react-select"
import Crad from '../components/Card';
import Card from '../components/Card';

type Props = {
  notes: Note[];
  availableTags: Tag[];
};

const Main = ({notes,availableTags}:Props) => {
  console.log(notes);
  const [query,setQuery]=useState<string>("");
  const [selectedTags,setSelectedTags]=useState<Tag[]>([]);

  const filtredNotes= notes.filter((note)=>
    note.title.toLowerCase().includes(query.toLowerCase())
    
    &&
    selectedTags.every(s_tag=>note.tags.some(n_tag=>n_tag.value === s_tag.value)));

  return (
    <Container className='mx-auto py-5'>
      <Stack direction='horizontal' className='justify-content-between mb-4'>
        <div className='d-flex gap-3 align-items-center '>
          <img width={45} src="/note.png" alt="" />
          <h1>Notlar</h1>
        </div>
        <Link to="/new">
        <Button>Oluştur</Button>
        </Link>
      </Stack>
      <Form>
        <Row>
           <Col>
          <Form.Group>
            <Form.Label>Başlığa Göre Ara
            </Form.Label>
            <Form.Control onChange={(e)=>setQuery(e.target.value)} />
          </Form.Group>
          </Col>
          <Col>
          <Form.Group>
            <Form.Label>Etikete Göre Ara
            </Form.Label>
            <ReactSelect onChange={(allTags)=>setSelectedTags(allTags as Tag[])} 
            options={availableTags} isMulti className='text-black'/>
          </Form.Group>
          </Col>
        </Row>
      </Form>
     <Row xs={1} sm={2} lg={3} xl={4} className='mt-4 g-4'>
      {filtredNotes.map((note)=><Col key={note.id}>
        <Card note={note}/>
      </Col>)}
      </Row>

    </Container>
  )
}

export default Main
