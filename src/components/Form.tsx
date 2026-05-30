
import { useState, type FormEvent, useRef } from 'react'
import { Form,Col, Row, Button, Stack } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import  ReactSelect from "react-select/creatable"
import { v4 } from 'uuid'
import type { Tag } from '../types'
import type { CreateProps } from '../pages/Create'

const CustomForm = ({handleSubmit,createTag,availableTags,title="",
    tags=[],
    markdown="",
}:CreateProps) => {

    const navigate=useNavigate();
    const titleRef =useRef<HTMLInputElement>(null);
    const textRef =useRef<HTMLTextAreaElement>(null);
    const [selectedTags,setSelectedTags]=useState<Tag[]>(tags)

    const handleForm=(e:FormEvent)=>{
        e.preventDefault();

     const title=   titleRef.current?.value || "";
     const markdown=   textRef.current?.value || "";

     handleSubmit({title,markdown,tags:selectedTags});

     navigate("/")
        
    }
  return (
    <Form onSubmit={handleForm}>
        <Row className='my-4'>
            <Col>
              <Form.Group>
                <Form.Label>
                    Başlık
                </Form.Label>
                <Form.Control defaultValue={title} ref={titleRef}/>
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Form.Label>
                    Etiketler
                </Form.Label>
                <ReactSelect options={availableTags} onChange={(allTags)=>setSelectedTags(allTags as Tag[])} onCreateOption={(text:string)=>{
                    const newTag={label:text,value: v4()};
                    
                    createTag(newTag);
                    setSelectedTags([...selectedTags,newTag])
                }} isMulti className='text-black'/>
              </Form.Group>
            </Col>
        </Row>
        <Form.Group>

            <Form.Label>
                İçerik (markdown destekler)
            </Form.Label>
            <Form.Control ref={textRef} as="textarea" style={{minHeight:"300px", maxHeight:"450px"}} defaultValue={markdown}/>
        </Form.Group>
        <Stack direction='horizontal' className='justify-content-end mt-5' gap={4}>
            <Link to={".."}>
            <Button type='button' variant='secondary'>
                Geri
            </Button>
            </Link>
            <Button type='submit'>
                Kaydet
            </Button>
        </Stack>
    </Form>
  )
}

export default CustomForm
